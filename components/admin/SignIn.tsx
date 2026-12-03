"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { LockKeyhole, Eye, EyeOff } from "lucide-react";
import { studioRequest } from "./client";

export function SignIn({ photo }: { photo?: string }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [visible, setVisible] = useState(false);
  async function enter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get("password");
    setBusy(true); setError("");
    try { await studioRequest({ action: "login", password }); window.location.reload(); }
    catch (e) { setError((e as Error).message); setBusy(false); }
  }
  return <main className="studio login">
    <section className="login-form">
      <Image src="/brand/logo-primary.svg" width={210} height={49} alt="Chithrika Digital Studio" />
      <div><div className="icon-tile"><LockKeyhole /></div><h1>Studio sign in</h1>
        <p>Open your workspace to manage the website.</p>
        <form onSubmit={enter}><label className="field">Studio password
          <span className="password-input"><input name="password" type={visible ? "text" : "password"} autoComplete="current-password" required /><button type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)}>{visible ? <EyeOff /> : <Eye />}</button></span>
        </label>{error && <p role="alert" className="error">{error}</p>}
        <button className="primary" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button></form>
      </div>
      <Link href="/" className="text-link">Visit the website</Link>
    </section>
    <div className="login-art">{photo && <Image src={photo} alt="" fill sizes="60vw" priority />}<div><span>Chithrika Digital Studio</span><strong>Life in Frames.</strong></div></div>
  </main>;
}
