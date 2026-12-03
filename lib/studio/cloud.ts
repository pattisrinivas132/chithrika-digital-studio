import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { changeState, liveMedia, readState, StudioError } from "./store";

const root = "chithrika-photo-studio/";
const previewPrefix = "admin-preview/";
const formats = { image: ["jpg", "jpeg", "png", "webp"], video: ["mp4"] };

function credentials() {
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud || !key || !secret) throw new StudioError("Connect the studio’s Cloudinary account to manage media.", 503);
  return { api: `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloud)}`, key, secret };
}

function signed(params: Record<string, string>) {
  const { key, secret } = credentials();
  const text = Object.keys(params).sort().map(k => `${k}=${params[k]}`).join("&");
  return { ...params, api_key: key, signature: createHash("sha256").update(text + secret).digest("hex") };
}

export async function issueUpload(kind: "image" | "video") {
  const { api } = credentials();
  const id = randomUUID();
  const publicId = root + (liveMedia() ? "admin/" : previewPrefix) + id;
  const params = signed({
    public_id: publicId, timestamp: String(Math.floor(Date.now() / 1000)), overwrite: "false",
    allowed_formats: formats[kind].join(","),
  });
  await changeState(state => {
    if (Object.keys(state.tickets).length >= 100) throw new StudioError("Finish pending uploads or retry media cleanup before adding more.", 429);
    // Cloudinary accepts a signature for an hour. Allow time for an upload already in flight.
    state.tickets[id] = { kind, publicId, expires: Date.now() + 2 * 3600_000 };
  });
  return { id, url: `${api}/${kind}/upload`, params };
}

export async function uploadedFile(id: string) {
  const { state } = await readState();
  const ticket = state.tickets[id];
  if (!ticket || ticket.expires <= Date.now()) throw new StudioError("This upload has expired. Choose the file again.");
  const { api, key, secret } = credentials();
  const response = await fetch(`${api}/resources/${ticket.kind}/upload/${encodeURIComponent(ticket.publicId)}`, {
    headers: { Authorization: "Basic " + Buffer.from(key + ":" + secret).toString("base64") }, cache: "no-store",
  });
  if (!response.ok) throw new StudioError("Cloudinary could not confirm this upload. Please try publishing again.", 502);
  const info = await response.json();
  const max = ticket.kind === "image" ? 15 : 90;
  if (info.public_id !== ticket.publicId || info.resource_type !== ticket.kind || !formats[ticket.kind].includes(info.format) ||
      !Number.isFinite(info.bytes) || info.bytes > max * 1024 * 1024) {
    throw new StudioError(`Choose a supported ${ticket.kind} smaller than ${max} MB.`);
  }
  return { kind: ticket.kind, src: "/images/" + ticket.publicId.slice(root.length) + "." + info.format };
}

export function mayDestroy(src: string) {
  return src.startsWith("/images/") && (liveMedia() || src.startsWith("/images/" + previewPrefix));
}

async function destroy(src: string) {
  if (!mayDestroy(src)) return;
  const { api } = credentials();
  const publicId = root + src.slice("/images/".length).replace(/\.[a-z0-9]+$/i, "");
  const kind = src.endsWith(".mp4") ? "video" : "image";
  const response = await fetch(`${api}/${kind}/destroy`, {
    method: "POST",
    body: new URLSearchParams(signed({ public_id: publicId, timestamp: String(Math.floor(Date.now() / 1000)), invalidate: "true" })),
  });
  if (!response.ok || !["ok", "not found"].includes((await response.json()).result)) throw new Error("Cloudinary cleanup pending");
}

// The same job may safely retry after a network failure or Worker restart.
export async function cleanMedia() {
  const { state } = await readState();
  const expired = Object.entries(state.tickets).filter(([, ticket]) => ticket.expires <= Date.now());
  if (expired.length) {
    await changeState(current => {
      for (const [id, ticket] of expired) {
        if (!current.tickets[id]) continue;
        const src = "/images/" + ticket.publicId.slice(root.length) + (ticket.kind === "video" ? ".mp4" : ".jpg");
        if (!current.retired.includes(src)) current.retired.push(src);
        delete current.tickets[id];
      }
    });
  }
  const retired = expired.length ? (await readState()).state.retired : state.retired;
  const completed: string[] = [];
  for (const src of retired.slice(0, 6)) {
    try { await destroy(src); completed.push(src); } catch { /* Keep the durable job for the next attempt. */ }
  }
  if (completed.length) await changeState(current => { current.retired = current.retired.filter(src => !completed.includes(src)); });
}
