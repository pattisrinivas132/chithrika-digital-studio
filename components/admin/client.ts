import type { Workspace } from "@/lib/studio/store";
import type { EnquiryRecord } from "@/lib/studio/inbox";

export type StudioResponse = { studio: Workspace; enquiries: EnquiryRecord[] };

export async function studioRequest<T>(input: object): Promise<T> {
  const response = await fetch("/api/studio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Please try again.");
  return data;
}

export function uploadFile(url: string, params: Record<string, string>, file: File, progress: (n: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const form = new FormData();
    for (const [k, v] of Object.entries(params)) form.append(k, v);
    form.append("file", file);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    xhr.timeout = 180000;
    xhr.upload.onprogress = e => { if (e.lengthComputable) progress(Math.round(100 * e.loaded / e.total)); };
    xhr.onload = () => xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error("Cloudinary could not accept this file. Check its format and try again."));
    xhr.ontimeout = xhr.onerror = () => reject(new Error("The upload was interrupted. Check your connection and try again."));
    xhr.send(form);
  });
}
