import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full rounded-xl border border-line bg-background/70 px-4 py-3.5 text-[15px] text-foreground placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15";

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
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl border border-line bg-surface p-6 shadow-[0_30px_80px_-30px_rgba(47,107,255,0.35)] md:p-8">
      <div className="flex items-baseline justify-between">
        <h3 className="font-display text-xl font-semibold tracking-tight">Send a message</h3>
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Replies within a day</span>
      </div>
      <div>
        <label htmlFor="cf-name" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Name
        </label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required className={field}
          placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="cf-email" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Email
        </label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required className={field}
          placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Message
        </label>
        <textarea id="cf-message" name="message" rows={5} required className={`${field} resize-none`}
          placeholder="Tell me a bit about what you have in mind" value={message}
          onChange={(e) => setMessage(e.target.value)} />
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" type="text" tabIndex={-1} autoComplete="off"
          value={honey} onChange={(e) => setHoney(e.target.value)} />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-7 py-4 text-[15px] font-semibold text-white transition-all duration-200 hover:brightness-110 disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : <>Send message <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span></>}
      </button>
      <div aria-live="polite" className="min-h-6 text-sm">
        {status === "success" && <p className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-foreground">Thanks, your message is on its way. I will reply soon.</p>}
        {status === "error" && <p role="alert" className="text-foreground underline decoration-accent decoration-2 underline-offset-4">{error}</p>}
      </div>
    </form>
  );
}
