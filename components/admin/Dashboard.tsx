"use client";

import Image from "next/image";
import { Activity, ArrowUpRight, Camera, CircleHelp, ExternalLink, FileText, Film, ImageIcon, Inbox, LayoutGrid, LogOut, Plus, Search, Settings, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { portfolioCategories } from "@/data/portfolio";
import type { StudioMedia } from "@/data/studio-media";
import type { Workspace } from "@/lib/studio/store";
import type { EnquiryRecord } from "@/lib/studio/inbox";
import { Dialog, MediaEditor, PageEditor } from "./Editors";
import { studioRequest, type StudioResponse } from "./client";

const nav = [
  { name: "Overview", icon: LayoutGrid },
  { name: "Media library", icon: ImageIcon },
  { name: "Website pages", icon: FileText },
  { name: "Enquiries", icon: Inbox },
  { name: "Studio settings", icon: Settings },
] as const;
type View = typeof nav[number]["name"];
const profileLabels = { region: "Studio location", phone: "Phone", email: "Email", whatsapp: "WhatsApp number with country code", address: "Street address", hours: "Opening hours" };
const formatDate = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

function MediaCard({ item, activate }: { item: StudioMedia; activate: () => void }) {
  return <button className="media-card" onClick={activate}>
    <div className="media-frame">{item.kind === "image"
      ? <Image src={item.src} alt="" fill sizes="(max-width: 650px) 46vw, 250px" />
      : <Film size={32} />}</div>
    <div className="media-label"><strong>{item.title}</strong><small>{item.category}</small></div>
  </button>;
}

export function Dashboard({ initial, initialEnquiries }: { initial: Workspace; initialEnquiries: EnquiryRecord[] }) {
  const [studio, setStudio] = useState(initial);
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [view, setView] = useState<View>("Overview");
  const [media, setMedia] = useState<StudioMedia | "new">();
  const [page, setPage] = useState<string>();
  const [enquiry, setEnquiry] = useState<string>();
  const [help, setHelp] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(24);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const unread = enquiries.filter(item => !item.handled).length;
  const filtered = studio.media.filter(item => (!category || item.category === category) &&
    [item.title, item.description, ...item.locations].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const cover = studio.media.find(item => item.key.endsWith("/home-hero-wedding.webp")) ?? studio.media.find(item => item.kind === "image");
  const featured = studio.media.filter(item => item.kind === "image" && (item.changed || item.locations.includes("Homepage"))).sort((a,b) => Number(b.changed)-Number(a.changed)).slice(0, 4);
  const selected = enquiries.find(item => item.id === enquiry);

  function navigate(next: View) { setView(next); setError(""); }
  function done(result: StudioResponse, notice: string) {
    setStudio(result.studio); setEnquiries(result.enquiries); setMedia(undefined); setPage(undefined); setMessage(notice); setError("");
  }
  async function action(input: object, notice: string) {
    setBusy(true); setError("");
    try { done(await studioRequest(input), notice); }
    catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }
  async function logout() {
    try { await studioRequest({ action: "logout" }); window.location.reload(); }
    catch (e) { setError((e as Error).message); }
  }
  function profile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void action({ action: "profile", revision: studio.revision, fields: Object.fromEntries(new FormData(event.currentTarget)) }, "Studio details published");
  }
  return <div className="studio dashboard">
    <a className="sr-only focus:not-sr-only" href="#workspace">Skip to workspace</a>
    <aside className="sidebar">
      <a href="/admin" className="admin-brand"><Image src="/brand/logo-monogram.svg" width={39} height={39} alt="" /><span><strong>Chithrika</strong><small>Digital Studio</small></span></a>
      <nav aria-label="Workspace">{nav.map(({ name, icon: Icon }) => <button key={name} aria-current={view === name ? "page" : undefined} onClick={() => navigate(name)}><Icon size={19} />{name}{name === "Enquiries" && unread > 0 && <b>{unread}</b>}</button>)}</nav>
      <div className="sidebar-bottom"><button onClick={() => setHelp(true)}><CircleHelp size={19} /> Help and shortcuts</button><button onClick={logout}><LogOut size={19} /> Sign out</button></div>
    </aside>
    <main id="workspace">
      <header className="topbar"><span>Studio workspace <span className="crumb">/</span> <strong>{view}</strong></span><a className="secondary" href="/" target="_blank" rel="noreferrer">View website <ExternalLink size={15} /></a></header>
      <div className="canvas">
        {studio.preview && <p className="preview-note">Preview workspace <span>Changes appear on this local website.</span></p>}
        {message && <div className="notice" role="status">{message}<button aria-label="Dismiss message" onClick={() => setMessage("")}><X size={17} /></button></div>}
        {error && <p className="error" role="alert">{error}</p>}
        {studio.cleanup > 0 && <div className="notice">Cloudinary cleanup pending for {studio.cleanup} {studio.cleanup === 1 ? "file" : "files"}.<button className="secondary" disabled={busy} onClick={() => action({ action: "cleanup" }, "Cleanup checked")}>Retry</button></div>}
        {view === "Overview" && <>
          <section className="welcome"><div className="hero-art">{cover && <Image src={cover.src} alt="" fill sizes="(max-width: 650px) 100vw, 700px" priority />}</div>
            <div className="welcome-copy"><p>Chithrika Digital Studio</p><h1>Your studio<br />workspace.</h1><span>Manage the work your clients see and the enquiries they send.</span><button className="primary" onClick={() => setMedia("new")}><Plus size={18} /> Add photos</button></div>
          </section>
          <div className="stats">
            {([{ label: "Media files", number: studio.media.length, icon: Camera, next: "Media library" }, { label: "Editable pages", number: Object.keys(studio.pages).length, icon: FileText, next: "Website pages" }, { label: "New enquiries", number: unread, icon: Inbox, next: "Enquiries" }] as const).map(({ label, number, icon: Icon, next }) =>
              <button key={label} className="stat" onClick={() => navigate(next)}><span className="icon-tile"><Icon size={20} /></span><span><small>{label}</small><strong>{number}</strong></span><ArrowUpRight size={17} /></button>)}
          </div>
          <section><div className="section-head"><div><h2>From your library</h2><p>Open a file to see where it appears and make changes.</p></div><button className="secondary" onClick={() => navigate("Media library")}>All media</button></div>
            <div className="media-grid">{featured.map(item => <MediaCard key={item.key} item={item} activate={() => setMedia(item)} />)}</div>
          </section>
          <section className="panel activity"><div className="section-head"><h2>Recent updates</h2><Activity size={21} /></div>
            {studio.updates.length ? <ul className="rows">{studio.updates.slice(0, 5).map((entry, i) => <li key={i}><span><strong>{entry.title}</strong><small>{entry.detail}</small></span><small>{formatDate.format(entry.time)}</small></li>)}</ul> : <p>Published changes will appear here.</p>}
          </section>
        </>}
        {view === "Media library" && <>
          <div className="section-head lead"><div><h1>Media library</h1><p>Search, replace and organise the photos on your website.</p></div><button className="primary" onClick={() => setMedia("new")}><Plus size={18} /> Add photos</button></div>
          <div className="filters"><label className="search"><Search size={18} /><input aria-label="Search media" placeholder="Search by title or where it’s used" value={query} onChange={e => { setQuery(e.target.value); setLimit(24); }} /></label><select aria-label="Filter by collection" value={category} onChange={e => { setCategory(e.target.value); setLimit(24); }}><option value="">All collections</option>{portfolioCategories.map(c => <option key={c}>{c}</option>)}</select></div>
          <p className="result-count">{filtered.length} {filtered.length === 1 ? "file" : "files"}</p>
          {filtered.length ? <div className="media-grid">{filtered.slice(0, limit).map(item => <MediaCard key={item.key} item={item} activate={() => setMedia(item)} />)}</div> : <div className="panel empty"><ImageIcon /><h2>No files found</h2><p>Try a different search or collection.</p></div>}
          {limit < filtered.length && <button className="secondary load-more" onClick={() => setLimit(limit + 24)}>Show more files</button>}
        </>}
        {view === "Website pages" && <>
          <div className="section-head lead"><div><h1>Website pages</h1><p>Edit headings, introductions, gallery text and search descriptions.</p></div></div>
          <ul className="panel rows">{Object.entries(studio.pages).map(([slug, item]) => <li key={slug}><FileText size={19} /><span><strong>{item.name}</strong><small>{slug === "home" ? "/" : "/" + slug}</small></span><button className="secondary" onClick={() => setPage(slug)}>Edit page<span className="sr-only"> {item.name}</span></button></li>)}</ul>
        </>}
        {view === "Enquiries" && <>
          <div className="section-head lead"><div><h1>Enquiries</h1><p>Follow up with visitors who sent a copy of their message to the studio.</p></div></div>
          {enquiries.length ? <ul className="panel rows">{enquiries.map(item => <li key={item.id}><span><strong>{item.details.name}</strong><small>{formatDate.format(item.created)} · {item.handled ? "Handled" : "New"}</small></span><button className="secondary" onClick={() => setEnquiry(item.id)}>Open<span className="sr-only"> enquiry from {item.details.name}</span></button></li>)}</ul> :
            <div className="panel empty"><Inbox /><h2>No enquiries yet</h2><p>New enquiries will appear here when visitors choose to send a copy from the contact form.</p><a href="/contact" className="secondary">View contact page</a></div>}
        </>}
        {view === "Studio settings" && <>
          <div className="section-head lead"><div><h1>Studio settings</h1><p>Update how clients find and contact your studio.</p></div></div>
          <form className="panel profile" onSubmit={profile}><h2>Contact details</h2><div className="profile-fields">
            {(Object.keys(profileLabels) as (keyof typeof profileLabels)[]).map(key => <label className="field" key={key}>{profileLabels[key]}<input name={key} defaultValue={studio.profile[key]} required={key === "region"} type={key === "email" ? "email" : key === "phone" || key === "whatsapp" ? "tel" : "text"} maxLength={240} /></label>)}
          </div><button className="primary" disabled={busy}>{busy ? "Publishing…" : "Publish contact details"}</button></form>
        </>}
      </div>
    </main>
    {media && <MediaEditor item={media === "new" ? undefined : media} studio={studio} done={done} close={() => setMedia(undefined)} />}
    {page && <PageEditor slug={page} studio={studio} done={done} close={() => setPage(undefined)} />}
    {selected && <Dialog title={selected.details.name} close={() => setEnquiry(undefined)} busy={busy}><div className="editor-body"><p>{formatDate.format(selected.created)} · {selected.handled ? "Handled" : "New"}</p><p className="message-body">{selected.details.message}</p><p>{selected.details.service}{selected.details.date ? " · " + selected.details.date : ""}{selected.details.location ? " · " + selected.details.location : ""}</p><div className="inline-actions"><a className="secondary" href={"tel:" + selected.details.phone.replace(/[^\d+]/g, "")}>Call {selected.details.phone}</a>{selected.details.email && <a className="secondary" href={"mailto:" + selected.details.email}>Reply by email</a>}</div>{error && <p role="alert" className="error">{error}</p>}</div><div className="modal-actions"><button className="primary" disabled={busy} onClick={() => action({ action: "enquiry", id: selected.id, handled: !selected.handled }, "Enquiry updated")}>{selected.handled ? "Mark as new" : "Mark as handled"}</button></div></Dialog>}
    {help && <Dialog title="Workspace help" close={() => setHelp(false)}><div className="editor-body"><p><strong>Add work</strong> with Add photos. Choose a collection so the photo appears in that gallery and Life in Frames.</p><p><strong>Replace a file</strong> by opening it in Media library and choosing a replacement. The editor shows where the file is used.</p><p><strong>Update the website</strong> under Website pages or Studio settings. Use View website to review your published changes.</p></div></Dialog>}
  </div>;
}
