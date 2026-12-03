import "server-only";
import { portfolioCategories, type PortfolioCategory } from "@/data/portfolio";
import { pageDefinitions } from "@/data/page-content";
import type { StudioMedia } from "@/data/studio-media";
import { changeState, initialProfile, publishedMedia, StudioError, type StudioProfile } from "./store";
import { cleanMedia, mayDestroy, uploadedFile } from "./cloud";

export function field(value: unknown, name: string, limit: number, required = true) {
  if (typeof value !== "string" || (required && !value.trim()) || value.trim().length > limit)
    throw new StudioError(`Check ${name} (up to ${limit} characters).`);
  return value.trim();
}

function profileFields(input: Record<string, unknown>) {
  const entries = Object.keys(initialProfile).map(key => [key, field(input[key], key, 240, key === "region")]);
  const result = Object.fromEntries(entries) as unknown as StudioProfile;
  result.whatsapp = result.whatsapp.replace(/[+\s()-]/g, "");
  if (result.whatsapp && !/^[1-9]\d{7,14}$/.test(result.whatsapp)) throw new StudioError("Include the country code in the WhatsApp number.");
  if (result.phone && !/^\+?[\d ()-]{7,24}$/.test(result.phone)) throw new StudioError("Check the studio phone number.");
  if (result.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result.email)) throw new StudioError("Check the studio email address.");
  return result;
}

export async function publish(input: Record<string, unknown>) {
  const uploadId = typeof input.upload === "string" ? input.upload : "";
  if (uploadId && !/^[a-f\d-]{36}$/.test(uploadId)) throw new StudioError("Choose the file again.");
  const upload = uploadId ? await uploadedFile(uploadId) : undefined;
  const values = input.fields as Record<string, unknown> | undefined;
  await changeState(state => {
    if (input.revision !== state.revision) throw new StudioError("This workspace changed in another tab. Refresh and review the latest version.", 409);
    let title: string;
    let detail: string;
    if (input.action === "page" && values) {
      const slug = field(input.slug, "page", 60);
      if (!Object.hasOwn(pageDefinitions, slug)) throw new StudioError("Choose a website page.");
      const page = pageDefinitions[slug];
      const updates = Object.fromEntries(Object.keys(page.fields).map(key => [key, field(values[key], key, 1200)]));
      state.pages[slug] = updates;
      title = page.name; detail = "Page updated";
    } else if (input.action === "profile" && values) {
      state.profile = profileFields(values);
      title = "Studio details"; detail = "Contact information updated";
    } else if (input.action === "media" || input.action === "delete") {
      const media = publishedMedia(state);
      const old = media.find(item => item.key === input.key);
      if (input.key && !old) throw new StudioError("This file has already been removed.", 409);
      if (input.action === "delete") {
        if (!old) throw new StudioError("Choose a file to delete.");
        state.edits[old.key] = null;
        title = old.title; detail = "File deleted";
      } else {
        if (!values || (!old && !upload)) throw new StudioError("Choose a photo to publish.");
        if (upload && (!Object.hasOwn(state.tickets, uploadId) || (old && old.kind !== upload.kind)))
          throw new StudioError("Choose a replacement of the same file type.");
        if (!old && upload?.kind !== "image") throw new StudioError("Select the homepage film to replace a video.");
        const category = values.category as PortfolioCategory;
        if (!portfolioCategories.includes(category)) throw new StudioError("Choose a collection.");
        const data: StudioMedia = {
          key: old?.key ?? uploadId, src: upload?.src ?? old!.src, title: field(values.title, "title", 140),
          description: field(values.description, "image description", 700), category, kind: old?.kind ?? "image",
          locations: old && !old.added ? old.locations : ["Life in Frames", category + " gallery"],
          portfolio: old?.portfolio ?? true, changed: true, added: old?.added ?? true,
          replaced: old ? old.replaced || Boolean(upload) : false,
        };
        state.edits[data.key] = data;
        if (upload) delete state.tickets[uploadId];
        title = data.title; detail = old ? upload ? "File replaced" : "File details updated" : "Photo published";
      }
      if (old && (upload || input.action === "delete") && mayDestroy(old.src) &&
          !publishedMedia(state).some(item => item.src === old.src) && !state.retired.includes(old.src)) state.retired.push(old.src);
    } else throw new StudioError("Choose an available studio action.");
    state.revision++;
    state.updates = [{ title, detail, time: Date.now() }, ...state.updates].slice(0, 30);
  });
  await cleanMedia();
}
