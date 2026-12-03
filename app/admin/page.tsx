import type { Metadata } from "next";
import { isSignedIn } from "@/lib/studio/auth";
import { cleanMedia } from "@/lib/studio/cloud";
import { readState, workspace } from "@/lib/studio/store";
import { listEnquiries } from "@/lib/studio/inbox";
import { SignIn } from "@/components/admin/SignIn";
import { Dashboard } from "@/components/admin/Dashboard";
import "./studio.css";

export const metadata: Metadata = { title: "Studio workspace", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function StudioPage() {
  const signedIn = await isSignedIn();
  if (signedIn) await cleanMedia();
  const studio = workspace((await readState()).state);
  if (!signedIn) {
    const cover = studio.media.find(m => m.key.includes("home-hero-wedding")) ?? studio.media.find(m => m.kind === "image");
    return <SignIn photo={cover?.src} />;
  }
  return <Dashboard initial={studio} initialEnquiries={await listEnquiries()} />;
}
