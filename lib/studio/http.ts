import { StudioError } from "./store";

export async function readInput(req: Request): Promise<Record<string, unknown>> {
  const origin = req.headers.get("origin");
  const url = new URL(req.url);
  const host = req.headers.get("host") ?? url.host;
  const forwardedProtocol = req.headers.get("x-forwarded-proto");
  const protocol = forwardedProtocol === "https" ? "https:" : url.protocol;
  if (origin !== `${protocol}//${host}`) throw new StudioError("Open the form on the studio website.", 403);
  if (!req.headers.get("content-type")?.startsWith("application/json")) throw new StudioError("Expected a JSON form.", 415);
  if (Number(req.headers.get("content-length")) > 32000) throw new StudioError("This form is too large.", 413);
  const raw = await req.text();
  if (raw.length > 32000) throw new StudioError("This form is too large.", 413);
  try {
    const data = JSON.parse(raw);
    if (data && typeof data === "object" && !Array.isArray(data)) return data;
  } catch { /* Report a readable validation error below. */ }
  throw new StudioError("This form could not be read.");
}

export function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

export function failure(error: unknown) {
  if (error instanceof StudioError) return json({ error: error.message }, error.status);
  console.error("Studio request failed", error instanceof Error ? error.name : "Unknown error");
  return json({ error: "The studio could not complete this request. Please try again." }, 503);
}
