"use client";

import { useState } from "react";
import { Mail, Linkedin, Github, MapPin, Download, Copy, Check, Send, Radio } from "lucide-react";
import { profile } from "@/content/profile";
import { cx } from "@/lib/site";

/**
 * Contact form. If NEXT_PUBLIC_FORM_ENDPOINT is set (e.g. a Formspree / Getform URL)
 * the message is POSTed there as JSON. Otherwise the visitor's mail client opens
 * with the message pre-filled — works on any static host with zero setup.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent" | "error";

export default function TeamRadio() {
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const channels = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Linkedin, label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.linkedin },
    ...(profile.github ? [{ icon: Github, label: "GitHub", value: profile.github.replace(/^https?:\/\//, ""), href: profile.github }] : []),
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!data.name?.trim()) errs.name = "Please add your name";
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) errs.email = "Please add a valid email";
    if ((data.message ?? "").trim().length < 10) errs.message = "Message should be at least 10 characters";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (data.company_website) return; // honeypot

    setStatus("sending");
    if (ENDPOINT) {
      try {
        const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("sent");
        (e.target as HTMLFormElement).reset();
      } catch {
        setStatus("error");
      }
      return;
    }
    const subject = encodeURIComponent(`[Portfolio] ${data.topic} — ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name}${data.organization ? `, ${data.organization}` : ""}\n${data.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  const field = "w-full border border-white/15 bg-carbon-950 px-3 py-3 text-sm text-paper placeholder:text-silver-600 focus:border-racing focus:outline-none";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Channels */}
      <div className="flex flex-col gap-6 lg:col-span-5">
        <div className="panel ticks">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <span className="flex items-center gap-2 label text-paper"><Radio size={14} className="text-racing" /> Open channels</span>
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase text-signal-green">
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-signal-green" /> Receiving
            </span>
          </div>
          <ul className="divide-y divide-white/5">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 px-5 py-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center border border-white/15"><Icon size={16} /></span>
                <span className="min-w-0 flex-1">
                  <span className="label block text-[10px]">{label}</span>
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block truncate text-sm text-paper hover:text-racing">
                      {value}
                    </a>
                  ) : (
                    <span className="block truncate text-sm text-paper">{value}</span>
                  )}
                </span>
                {label === "Email" && (
                  <button
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(profile.email);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1800);
                      } catch {}
                    }}
                    className="p-2 text-silver hover:text-paper"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={15} className="text-signal-green" /> : <Copy size={15} />}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        <a href={profile.cvUrl} download className="group flex items-center justify-between border border-white/15 p-5 transition hover:border-racing hover:bg-racing/5">
          <span>
            <span className="label block text-[10px]">Technical dossier</span>
            <span className="font-display text-2xl font-bold uppercase">Download CV</span>
          </span>
          <span className="grid h-12 w-12 place-items-center bg-racing text-white transition group-hover:translate-y-0.5"><Download size={20} /></span>
        </a>

        {/* radio transcript */}
        <div className="hidden border-l-2 border-racing/60 pl-4 font-mono text-xs leading-relaxed text-silver lg:block" aria-hidden>
          <p><span className="text-racing">ENG:</span> Gap is closing. Strategy confirmed.</p>
          <p><span className="text-paper">YOU:</span> Copy. Ready when you are.</p>
          <p><span className="text-racing">ENG:</span> Box this lap — send the message.</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={onSubmit} noValidate className="border border-white/10 bg-carbon-850/60 p-5 sm:p-8 lg:col-span-7">
        <div className="mb-6 flex items-center justify-between">
          <span className="label text-paper">Transmit message</span>
          <span className="font-mono text-[10px] text-silver">CH 07 · {ENDPOINT ? "DIRECT" : "VIA MAIL CLIENT"}</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="label mb-1.5 block text-[10px]">Name *</span>
            <input name="name" autoComplete="name" className={field} placeholder="Jane Doe" aria-invalid={!!errors.name} />
            {errors.name && <span className="mt-1 block text-xs text-racing-400">{errors.name}</span>}
          </label>
          <label className="block">
            <span className="label mb-1.5 block text-[10px]">Email *</span>
            <input name="email" type="email" autoComplete="email" className={field} placeholder="jane@company.com" aria-invalid={!!errors.email} />
            {errors.email && <span className="mt-1 block text-xs text-racing-400">{errors.email}</span>}
          </label>
          <label className="block">
            <span className="label mb-1.5 block text-[10px]">Organization</span>
            <input name="organization" autoComplete="organization" className={field} placeholder="Company / University" />
          </label>
          <label className="block">
            <span className="label mb-1.5 block text-[10px]">Topic</span>
            <select name="topic" className={field} defaultValue="Internship">
              <option>Internship</option>
              <option>Graduate role</option>
              <option>Research collaboration</option>
              <option>Project enquiry</option>
              <option>Other</option>
            </select>
          </label>
          <label className="block sm:col-span-2">
            <span className="label mb-1.5 block text-[10px]">Message *</span>
            <textarea name="message" rows={6} className={cx(field, "resize-y")} placeholder="Tell me about the opportunity…" aria-invalid={!!errors.message} />
            {errors.message && <span className="mt-1 block text-xs text-racing-400">{errors.message}</span>}
          </label>
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        </div>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-silver" role="status" aria-live="polite">
            {status === "idle" && "Standing by."}
            {status === "sending" && "Transmitting…"}
            {status === "sent" && (ENDPOINT ? "Message received. I'll be in touch — box, box." : "Opening your mail client — message pre-filled.")}
            {status === "error" && <span className="text-racing-400">Transmission failed. Please email me directly.</span>}
          </p>
          <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
            <Send size={15} /> {status === "sending" ? "Sending" : "Send message"}
          </button>
        </div>
      </form>
    </div>
  );
}
