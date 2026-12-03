import "server-only";
import { cache } from "react";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { seedMedia, type StudioMedia } from "@/data/studio-media";
import { pageDefinitions } from "@/data/page-content";
import { siteConfig } from "@/data/site";
import { canonicalCloudinaryImagePath } from "@/lib/cloudinary";

export class StudioError extends Error {
  constructor(message: string, readonly status = 400) { super(message); }
}

export interface StudioProfile {
  region: string;
  phone: string;
  email: string;
  whatsapp: string;
  address: string;
  hours: string;
}

export const initialProfile: StudioProfile = {
  region: siteConfig.region,
  phone: siteConfig.contact.phone ?? "",
  email: siteConfig.contact.email ?? "",
  whatsapp: siteConfig.contact.whatsappUrl?.split("/").pop() ?? "",
  address: siteConfig.contact.address ?? "",
  hours: siteConfig.contact.hours ?? "",
};

export interface Activity {
  title: string;
  detail: string;
  time: number;
}

interface UploadTicket {
  publicId: string;
  kind: "image" | "video";
  expires: number;
}

export interface StudioState {
  revision: number;
  edits: Record<string, StudioMedia | null>;
  pages: Record<string, Record<string, string>>;
  profile: StudioProfile;
  updates: Activity[];
  tickets: Record<string, UploadTicket>;
  retired: string[];
}

export async function studioDb() {
  return (await getCloudflareContext({ async: true })).env.STUDIO_DB;
}

export async function readState() {
  const db = await studioDb();
  const row = await db.prepare("SELECT seq, document FROM studio_state WHERE id = 1").first<{ seq: number; document: string }>();
  if (!row) throw new StudioError("The studio database needs its first migration.", 503);
  const state: StudioState = {
    revision: 0, edits: {}, pages: {}, profile: initialProfile, updates: [],
    tickets: {}, retired: [], ...JSON.parse(row.document),
  };
  return { state, seq: row.seq, db };
}

// Keep the content edit and its Cloudinary cleanup records in one durable write.
export async function changeState<T>(apply: (state: StudioState) => T) {
  for (let attempt = 0; attempt < 6; attempt++) {
    const { state, seq, db } = await readState();
    const result = apply(state);
    const write = await db.prepare("UPDATE studio_state SET seq = seq + 1, document = ? WHERE id = 1 AND seq = ?")
      .bind(JSON.stringify(state), seq).run();
    if (write.meta.changes === 1) return result;
  }
  throw new StudioError("Another update is finishing. Please try again.", 409);
}

export function publishedMedia(state: Pick<StudioState, "edits">): StudioMedia[] {
  const byKey = new Map(seedMedia.map(item => [item.key, item]));
  for (const [key, item] of Object.entries(state.edits)) {
    if (item) byKey.set(key, item);
    else byKey.delete(key);
  }
  return [...byKey.values()];
}

export function workspace(state: StudioState) {
  return {
    media: publishedMedia(state), profile: state.profile, revision: state.revision,
    pages: Object.fromEntries(Object.entries(pageDefinitions).map(([slug, page]) =>
      [slug, { name: page.name, fields: { ...page.fields, ...state.pages[slug] } }])),
    updates: state.updates, cleanup: state.retired.length,
    preview: !liveMedia(),
  };
}

export type Workspace = ReturnType<typeof workspace>;

export function liveMedia() {
  return process.env.NODE_ENV === "production" && process.env.STUDIO_MEDIA_MODE === "live";
}

export const getStudio = cache(async () => {
  const state = await readState().then(result => result.state).catch(error => {
    console.error("Public content could not be read from D1", error instanceof Error ? error.name : "Unknown error");
    return { edits: {}, profile: initialProfile, pages: {} };
  });
  const media = publishedMedia(state);
  const index = new Map(media.map(item => [item.key, item]));
  const { region, whatsapp, ...contact } = state.profile;
  return {
    media, find: (src: string) => index.get(canonicalCloudinaryImagePath(src)),
    profile: { ...siteConfig, region, contact: { ...contact, whatsappUrl: whatsapp ? `https://wa.me/${whatsapp}` : undefined } },
    pages: state.pages as StudioState["pages"],
  };
});

export async function getPageCopy(slug: string) {
  return { ...pageDefinitions[slug].fields, ...(await getStudio()).pages[slug] };
}
