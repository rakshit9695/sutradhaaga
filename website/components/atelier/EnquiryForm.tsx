"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const inputBase =
  "w-full bg-transparent border-b border-ink-text/25 py-3 font-sans text-ink-text placeholder:text-ink-muted/70 transition-colors duration-300 focus:border-copper focus:outline-none";

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="eyebrow mb-2 block text-ink-muted"
    >
      {children}
    </label>
  );
}

export default function EnquiryForm({
  defaultPiece = "",
}: {
  defaultPiece?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Honeypot — bots fill hidden fields.
    if (data.company) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-copper/30 bg-parchment-2/60 p-8 text-center">
        <p className="eyebrow text-copper">Received with thanks</p>
        <h3 className="mt-4 font-display text-2xl font-normal text-ink-text">
          We&rsquo;ll be in touch shortly.
        </h3>
        <p className="mt-4 font-serif leading-relaxed text-ink-text/75">
          Your enquiry is with {site.contact.person}. Expect a reply within a
          day. For anything sooner, WhatsApp or call the atelier directly.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a
            href={site.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-copper hover:text-copper-light"
          >
            WhatsApp →
          </a>
          <a
            href={site.contact.phoneHref}
            className="text-sm font-medium text-copper hover:text-copper-light"
          >
            Call {site.contact.phone} →
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-7" noValidate>
      {/* honeypot */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Your name</Label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Full name"
            className={inputBase}
          />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@email.com"
            className={inputBase}
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone / WhatsApp</Label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91"
            className={inputBase}
          />
        </div>
        <div>
          <Label htmlFor="viewing">Type of viewing</Label>
          <select id="viewing" name="viewing" className={cn(inputBase, "appearance-none")}>
            <option>Private viewing — in person</option>
            <option>Private viewing — video call</option>
            <option>General enquiry</option>
          </select>
        </div>
      </div>

      <div>
        <Label htmlFor="piece">Piece of interest</Label>
        <input
          id="piece"
          name="piece"
          defaultValue={defaultPiece}
          placeholder="Any piece in particular? (optional)"
          className={inputBase}
        />
      </div>

      <div>
        <Label htmlFor="message">A note</Label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="The occasion, a preferred time, anything you'd like us to know…"
          className={cn(inputBase, "resize-none")}
        />
      </div>

      {status === "error" && (
        <p className="font-sans text-sm text-copper">
          Something went wrong. Please try again, or WhatsApp us directly.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex items-center gap-2.5 rounded-full bg-copper px-8 py-4 font-sans text-sm font-medium tracking-wide text-parchment transition-all duration-500 hover:bg-copper-light disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Request a viewing"}
          <span className="transition-transform duration-500 group-hover:translate-x-1">
            →
          </span>
        </button>
        <p className="font-sans text-xs text-ink-muted">
          No checkout. No obligation. Just a conversation.
        </p>
      </div>
    </form>
  );
}
