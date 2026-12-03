import "server-only";
import { createHash } from "node:crypto";
import { validateEnquiry, type EnquiryInput } from "@/lib/enquiry";
import { studioDb, StudioError } from "./store";

export interface EnquiryRecord {
  id: string;
  created: number;
  handled: boolean;
  details: Omit<EnquiryInput, "website">;
}

export async function listEnquiries() {
  const db = await studioDb();
  const rows = await db.prepare("SELECT * FROM studio_enquiries ORDER BY created DESC").all<{ id: string; created: number; handled: number; details: string }>();
  return rows.results.map(row => ({ ...row, handled: Boolean(row.handled), details: JSON.parse(row.details) })) as EnquiryRecord[];
}

export async function changeEnquiry(id: unknown, handled: unknown) {
  if (typeof id !== "string" || typeof handled !== "boolean") throw new StudioError("Choose an enquiry.");
  await (await studioDb()).prepare("UPDATE studio_enquiries SET handled = ? WHERE id = ?").bind(Number(handled), id).run();
}

export async function saveEnquiry(req: Request, data: Record<string, unknown>) {
  const keys = ["name", "phone", "email", "service", "date", "location", "message", "website"] as const;
  const input = Object.fromEntries(keys.map(key => [key, typeof data[key] === "string" ? data[key].trim() : ""])) as unknown as EnquiryInput;
  if (input.website) return;
  if (data.consent !== true || typeof data.id !== "string" || !/^[a-f0-9-]{36}$/.test(data.id) ||
      Object.keys(validateEnquiry(input)).length || input.email.length > 254)
    throw new StudioError("Please check the form and confirm that we can keep your enquiry.");
  const db = await studioDb();
  if (await db.prepare("SELECT 1 FROM studio_enquiries WHERE id = ?").bind(data.id).first()) return;
  const now = Date.now();
  const end = (Math.floor(now / 3600000) + 1) * 3600000;
  const bucket = "inbox-" + createHash("sha256").update((req.headers.get("cf-connecting-ip") ?? "local") + end).digest("hex");
  await db.prepare("DELETE FROM studio_attempts WHERE expires <= ?").bind(now).run();
  const row = await db.prepare("INSERT INTO studio_attempts VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET count = count + 1 RETURNING count")
    .bind(bucket, end).first<{count:number}>();
  if (!row || row.count > 8) throw new StudioError("Please contact the studio directly on WhatsApp.", 429);
  await db.prepare("INSERT OR IGNORE INTO studio_enquiries(id,created,details) VALUES (?,?,?)").bind(data.id, now, JSON.stringify(input)).run();
}
