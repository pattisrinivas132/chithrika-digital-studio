"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { CloudUpload, Film, Trash2, X, ExternalLink, Camera } from "lucide-react";
import { portfolioCategories } from "@/data/portfolio";
import { cloudinaryVideoUrl } from "@/lib/cloudinary";
import type { StudioMedia } from "@/data/studio-media";
import type { Workspace } from "@/lib/studio/store";
import { studioRequest, uploadFile, type StudioResponse } from "./client";

export function Dialog({ title, close, busy = false, children }: { title: string; close: () => void; busy?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { el.close(); document.body.style.overflow = overflow; };
  }, []);
  return <dialog ref={ref} className="studio modal" aria-labelledby="dialog-name" onCancel={e => { e.preventDefault(); if (!busy) close(); }}>
    <div className="modal-head"><h2 id="dialog-name">{title}</h2><button className="icon-button" aria-label="Close editor" disabled={busy} onClick={close}><X /></button></div>
    {children}
  </dialog>;
}

const fieldNames: Record<string, string> = {
  heading: "Headline", accent: "Highlighted words", intro: "Introduction", galleryTitle: "Gallery heading",
  galleryIntro: "Gallery introduction", enquiryTitle: "Booking heading", enquiryBody: "Booking message",
  searchTitle: "Search title", searchDescription: "Search description", owner: "Photographer’s name", biography: "Photographer’s bio",
};

export function PageEditor({ slug, studio, close, done }: EditorProps & { slug: string }) {
  const page = studio.pages[slug];
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true); setError("");
    try { done(await studioRequest({ action: "page", revision: studio.revision, slug, fields }), "Page published"); }
    catch (e) { setError((e as Error).message); setBusy(false); }
  }
  const names = [...Object.keys(page.fields).filter(k => !k.startsWith("search")), "searchTitle", "searchDescription"];
  return <Dialog title={page.name} close={close} busy={busy}><form onSubmit={submit}>
    <div className="editor-body"><a className="text-link" href={slug === "home" ? "/" : "/" + slug} target="_blank" rel="noreferrer">View page <ExternalLink size={15} /></a>
      {names.map(key => <label className="field" key={key}>{fieldNames[key] ?? key}
        {["intro","biography","galleryIntro","enquiryBody","searchDescription"].includes(key) || page.fields[key].length > 105
          ? <textarea name={key} defaultValue={page.fields[key]} rows={3} required maxLength={1200} />
          : <input name={key} defaultValue={page.fields[key]} required maxLength={1200} />}
      </label>)}
      {error && <p className="error" role="alert">{error}</p>}
    </div><div className="modal-actions"><button type="button" className="secondary" disabled={busy} onClick={close}>Cancel</button><button className="primary" disabled={busy}>{busy ? "Publishing…" : "Publish changes"}</button></div>
  </form></Dialog>;
}

interface EditorProps { studio: Workspace; close: () => void; done: (result: StudioResponse, message: string) => void }

export function MediaEditor({ item, studio, close, done }: EditorProps & { item?: StudioMedia }) {
  const kind = item?.kind ?? "image";
  const [file, setFile] = useState<File>();
  const [localUrl, setLocalUrl] = useState("");
  const [title, setTitle] = useState(item?.title ?? "");
  const [description, setDescription] = useState(item?.description ?? "");
  const [category, setCategory] = useState(item?.category ?? "Weddings");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const uploaded = useRef<{file: File; id: string} | null>(null);
  useEffect(() => () => { if (localUrl) URL.revokeObjectURL(localUrl); }, [localUrl]);
  function pick(value?: File) {
    if (!value) return;
    const max = kind === "video" ? 90 : 15;
    if (!(kind === "video" ? ["video/mp4"] : ["image/jpeg","image/png","image/webp"]).includes(value.type) || value.size > max * 1024 * 1024) {
      setError(`Choose ${kind === "video" ? "an MP4" : "a JPG, PNG or WebP"} under ${max} MB.`); return;
    }
    setError(""); setLocalUrl(URL.createObjectURL(value)); setFile(value); uploaded.current = null;
    if (!title) setTitle(value.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "));
  }
  async function save(event: FormEvent) {
    event.preventDefault(); setError("");
    if (!file && !item) { setError("Choose a photo to publish."); return; }
    try {
      if (file && uploaded.current?.file !== file) {
        setBusy("Preparing upload…");
        const grant = await studioRequest<{id: string; url: string; params: Record<string,string>}>({ action: "sign", kind });
        await uploadFile(grant.url, grant.params, file, n => setBusy(`Uploading ${n}%…`));
        uploaded.current = { file, id: grant.id };
      }
      setBusy("Publishing…");
      const result = await studioRequest<StudioResponse>({ action: "media", key: item?.key, upload: uploaded.current?.id, revision: studio.revision, fields: { title, description, category } });
      done(result, item ? "File updated" : "Photo published");
    } catch (e) { setError((e as Error).message); setBusy(""); }
  }
  async function remove() {
    setBusy("Deleting…"); setError("");
    try { done(await studioRequest({ action: "delete", key: item!.key, revision: studio.revision }), "File removed from the website"); }
    catch (e) { setError((e as Error).message); setBusy(""); }
  }
  return <Dialog title={confirm ? "Delete this file?" : item ? "Edit file" : "Add a photo"} close={close} busy={!!busy}>
    {confirm ? <div className="editor-body"><p><strong>{item!.title}</strong> will be removed from {item!.locations.join(", ")}.</p>
      <p>{studio.preview && !item!.src.startsWith("/images/admin-preview/") ? "This preview protects the live website’s original file." : "The file will also be deleted from Cloudinary."}</p>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="inline-actions"><button className="secondary" disabled={!!busy} onClick={() => setConfirm(false)}>Keep file</button><button className="danger" disabled={!!busy} onClick={remove}>{busy || "Delete file"}</button></div>
    </div> : <form onSubmit={save}><div className="editor-body">
      {(file || item) && <div className="asset-preview">{kind === "video" ? <video controls src={localUrl || (item ? cloudinaryVideoUrl(item.src) : undefined)} /> :
        localUrl ? <Image src={localUrl} unoptimized fill sizes="500px" alt="Selected upload" /> : item ? <Image src={item.src} fill sizes="500px" alt={item.description} /> : <Camera />}</div>}
      <label className="drop" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); if (!busy) pick(e.dataTransfer.files[0]); }}>
        {kind === "video" ? <Film /> : <CloudUpload />}<strong>{file ? file.name : item ? "Choose a replacement file" : "Choose a photo or drop it here"}</strong><small>{kind === "video" ? "MP4 · up to 90 MB" : "JPG, PNG or WebP · up to 15 MB"}</small>
        <input aria-label="Choose file" type="file" disabled={!!busy} accept={kind === "video" ? "video/mp4" : "image/jpeg,image/png,image/webp"} onChange={e => pick(e.target.files?.[0])} />
      </label>
      <label className="field">Title<input required maxLength={140} value={title} onChange={e => setTitle(e.target.value)} /></label>
      <label className="field">Description<textarea required maxLength={700} rows={2} placeholder="Describe what is in the frame." value={description} onChange={e => setDescription(e.target.value)} /></label>
      <label className="field">Collection<select value={category} onChange={e => setCategory(e.target.value as typeof category)} disabled={!!item && !item.added && item.locations.some(l => l !== "Life in Frames")}>{portfolioCategories.map(c => <option key={c}>{c}</option>)}</select></label>
      <p className="hint">{item ? "Used on " + item.locations.join(" · ") : "Publishes to Life in Frames and the selected service gallery."}</p>
      {error && <p className="error" role="alert">{error}</p>}
    </div><div className="modal-actions">{item && <button className="delete-link" type="button" disabled={!!busy} onClick={() => setConfirm(true)}><Trash2 size={16} /> Delete</button>}<button className="secondary" type="button" disabled={!!busy} onClick={close}>Cancel</button><button className="primary" disabled={!!busy}>{busy || (item ? "Save changes" : "Publish photo")}</button></div></form>}
  </Dialog>;
}
