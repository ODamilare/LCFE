"use client";
import { useState } from "react";

const TYPES = [
  ["general", "General enquiry"], ["membership", "Membership"], ["markets", "Markets & products"],
  ["data", "Market data"], ["media", "Media & institutional"],
] as const;
type Status = "idle" | "sending" | "ok" | "error";

const field = "mt-2 w-full border border-forest-900/20 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-gold-500 focus:ring-1 focus:ring-gold-500";
const label = "block font-mono text-[11px] uppercase tracking-[0.16em] text-forest-900/70";

export function ContactForm({ defaultType = "general" }: { defaultType?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = await res.json().catch(() => ({}));
      if (res.ok) { setStatus("ok"); (e.target as HTMLFormElement).reset(); }
      else { setStatus("error"); setMsg(json.error ?? "Something went wrong. Please try again."); }
    } catch { setStatus("error"); setMsg("Network error. Please try again."); }
  }

  if (status === "ok") {
    return <div role="status" className="border border-gold-500/40 bg-white p-10"><h3 className="display text-3xl text-forest-900">Thank you.</h3><p className="mt-3 text-ink/70">Your enquiry has been received.</p></div>;
  }
  return (
    <form onSubmit={onSubmit} className="space-y-6 border border-forest-900/10 bg-white p-7 sm:p-10" noValidate={false}>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className={label}>Full name<input name="name" required autoComplete="name" className={field} /></label>
        <label className={label}>Organisation<input name="organisation" autoComplete="organization" className={field} /></label>
        <label className={label}>Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
        <label className={label}>Enquiry type
          <select name="type" defaultValue={defaultType} className={field}>{TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </label>
      </div>
      <label className={label}>Message<textarea name="message" required rows={6} className={field} /></label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" disabled={status === "sending"} className="bg-forest-900 px-8 py-3.5 text-sm font-medium tracking-wide text-white transition-colors hover:bg-forest-700 disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        {status === "error" && <p role="alert" className="text-sm text-rose-700">{msg}</p>}
      </div>
    </form>
  );
}
