"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/lib/data";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-wider text-foreground/60">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-xl border border-foreground/15 bg-forest-900/60 px-4 py-3 text-sm text-foreground outline-none transition focus:border-gold-300/70 focus:ring-2 focus:ring-gold-300/20"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-wider text-foreground/60">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-xl border border-foreground/15 bg-forest-900/60 px-4 py-3 text-sm text-foreground outline-none transition focus:border-gold-300/70 focus:ring-2 focus:ring-gold-300/20"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-wider text-foreground/60">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full resize-none rounded-xl border border-foreground/15 bg-forest-900/60 px-4 py-3 text-sm text-foreground outline-none transition focus:border-gold-300/70 focus:ring-2 focus:ring-gold-300/20"
          placeholder="Let's talk about a project, opportunity, or idea..."
        />
      </div>

      <button
        type="submit"
        className="glow-border w-full rounded-full bg-gold-400 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-forest-950 transition hover:bg-gold-300 sm:w-auto"
      >
        Send Message
      </button>

      {status === "sent" && (
        <p className="text-sm text-moss-300">
          Your email client should now be open — thank you for reaching out!
        </p>
      )}
    </form>
  );
}
