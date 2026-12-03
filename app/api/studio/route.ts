import { isSignedIn, signIn, signOut } from "@/lib/studio/auth";
import { cleanMedia, issueUpload } from "@/lib/studio/cloud";
import { publish } from "@/lib/studio/publish";
import { readState, StudioError, workspace } from "@/lib/studio/store";
import { changeEnquiry, listEnquiries } from "@/lib/studio/inbox";
import { failure, json, readInput } from "@/lib/studio/http";

export async function POST(req: Request) {
  try {
    const input = await readInput(req);
    if (input.action === "login") {
      await signIn(input.password, req);
      return json({ signedIn: true });
    }
    if (!await isSignedIn()) throw new StudioError("Your session has ended. Sign in again.", 401);
    switch (input.action) {
      case "logout": await signOut(); return json({ signedIn: false });
      case "sign":
        if (input.kind !== "video" && input.kind !== "image") throw new StudioError("Choose a photo or film.");
        await cleanMedia();
        return json(await issueUpload(input.kind));
      case "enquiry": await changeEnquiry(input.id, input.handled); break;
      case "cleanup": await cleanMedia(); break;
      default: await publish(input);
    }
    return json({ studio: workspace((await readState()).state), enquiries: await listEnquiries() });
  } catch (err) { return failure(err); }
}
