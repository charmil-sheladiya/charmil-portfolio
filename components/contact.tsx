"use client";
import { useState } from "react";
import { Mail, Phone, Linkedin, Send } from "lucide-react";

const EMAIL = "charmil09@outlook.com";
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const field = "w-full rounded-xl border border-white/15 bg-transparent p-4 focus:border-lime";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!KEY) {
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n${d.name}\n${d.email}`)}`;
      setStatus("Your email app should open with the message. Press send there.");
      return;
    }
    setBusy(true);
    try {
      const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...d, access_key: KEY }) });
      if (!r.ok) throw new Error();
      form.reset();
      setStatus("Message sent. Thank you!");
    } catch { setStatus(`Message not sent. Please email ${EMAIL} instead.`); }
    setBusy(false);
  }
  return <section id="contact" className="sec"><div className="wrap">
    <p className="mb-4 font-bold text-lime">HAVE A PROJECT IN MIND?</p>
    <h2 className="h2 mb-14 max-w-4xl">LET’S BUILD SOMETHING GREAT.</h2>
    <div className="grid gap-12 md:grid-cols-2">
      <div className="space-y-6">
        <h3 className="text-3xl font-bold">Let’s Work Together</h3>
        <p className="text-mute">Tell me about your WordPress or Shopify project, or a role you’re hiring for.</p>
        <p className="break-all text-xl">{EMAIL}<br />+91 9725462095</p>
        <div className="flex flex-wrap gap-3">
          <a className="btn btn-lime" href={`mailto:${EMAIL}`}><Mail size={18} />Email me</a>
          <a className="btn" href="tel:+919725462095"><Phone size={18} />Call</a>
          <a className="btn" href="https://www.linkedin.com/in/charmil-sheladiya/" target="_blank" rel="noopener noreferrer"><Linkedin size={18} />LinkedIn</a>
        </div>
      </div>
      <form onSubmit={submit} className="space-y-4">
        {[["name", "Name", "text"], ["email", "Email", "email"], ["subject", "Subject", "text"]].map(([n, l, t]) =>
          <label key={n} className="block text-sm text-mute">{l}<input required name={n} type={t} autoComplete={n === "subject" ? "off" : n} className={`${field} mt-2 text-white`} /></label>)}
        <label className="block text-sm text-mute">Message<textarea required name="message" rows={5} className={`${field} mt-2 text-white`} /></label>
        <button disabled={busy} className="btn btn-lime disabled:opacity-50">{busy ? "Sending…" : "Send message"} <Send size={16} /></button>
        <p role="status" className="text-lime">{status}</p>
      </form>
    </div>
  </div></section>;
}
