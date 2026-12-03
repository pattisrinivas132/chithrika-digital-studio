import { saveEnquiry } from "@/lib/studio/inbox";
import { failure, json, readInput } from "@/lib/studio/http";

export async function POST(req: Request) {
  try {
    await saveEnquiry(req, await readInput(req));
    return json({ saved: true });
  } catch (err) { return failure(err); }
}
