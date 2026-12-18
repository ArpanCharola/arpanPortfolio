import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full border-0 border-b border-white/15 bg-transparent px-0 py-3 text-xl text-foreground placeholder:text-muted/50 transition-colors focus:border-accent focus:outline-none";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honey) return; // bot
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || message.trim().length < 10) {
      setError("Please add your name, a valid email and a message of at least 10 characters.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("https://formsubmit.co/ajax/arpantech1130@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `Portfolio message from ${name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data: { success?: string | boolean } = await res.json();
      if (!res.ok || String(data.success) !== "true") throw new Error("send failed");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Something went wrong sending your message. Please try again or email me directly.");
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-8 overflow-hidden rounded-3xl border border-accent/25 bg-gradient-to-br from-[#10204a] via-surface to-surface p-7 shadow-[0_40px_100px_-40px_rgba(47,107,255,0.6)] md:p-10">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative">
        <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">Tell me about it.</h3>
        <p className="mt-2 text-sm text-muted">Usually replies within a day.</p>
      </div>
      <div className="relative">
        <label htmlFor="cf-name" className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-text">01 — Name</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required className={field}
          placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="relative">
        <label htmlFor="cf-email" className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-text">02 — Email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required className={field}
          placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="relative">
        <label htmlFor="cf-message" className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-text">03 — Message</label>
        <textarea id="cf-message" name="message" rows={3} required className={`${field} resize-none`}
          placeholder="What are you building?" value={message}
          onChange={(e) => setMessage(e.target.value)} />
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" type="text" tabIndex={-1} autoComplete="off"
          value={honey} onChange={(e) => setHoney(e.target.value)} />
      </div>
      <div className="relative flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group flex items-center gap-4 rounded-full bg-accent py-2 pl-7 pr-2 text-[15px] font-semibold text-white transition-all duration-200 hover:brightness-110 disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send message"}
          <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg text-accent transition-transform group-hover:translate-x-0.5">→</span>
        </button>
        <div aria-live="polite" className="min-h-6 text-sm">
          {status === "success" && <p className="text-accent-text">Thanks, your message is on its way.</p>}
          {status === "error" && <p role="alert" className="text-foreground underline decoration-accent decoration-2 underline-offset-4">{error}</p>}
        </div>
      </div>
    </form>
  );
}
