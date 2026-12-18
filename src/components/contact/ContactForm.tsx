import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full rounded-xl border border-line bg-surface px-4 py-3.5 text-[15px] text-foreground placeholder:text-muted/70 focus:border-accent focus:outline-none";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honey) return; // bot
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || message.trim().length < 10) {
      setError("Please add your name, a valid email and a message of at least 10 characters.");
      setStatus("error");
      return;
    }
    if (!serviceId || !templateId || !publicKey) {
      window.location.href = `mailto:arpantech1130@gmail.com?subject=${encodeURIComponent(`Portfolio message from ${name}`)}&body=${encodeURIComponent(`${message}\n\n${name} (${email})`)}`;
      return;
    }
    setStatus("sending");
    setError("");
    try {
      await emailjs.send(
        serviceId,
        templateId,
        { from_name: name, from_email: email, message },
        publicKey,
      );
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
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="cf-name" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
          Name
        </label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required className={field}
          placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="cf-email" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
          Email
        </label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required className={field}
          placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
          Message
        </label>
        <textarea id="cf-message" name="message" rows={6} required className={`${field} resize-none`}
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
        className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-[15px] font-medium text-accent-on transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      <div aria-live="polite" className="min-h-6 text-sm">
        {status === "success" && <p className="text-foreground">Thanks, your message is on its way. I will reply soon.</p>}
        {status === "error" && <p role="alert" className="text-foreground underline decoration-card-4 decoration-2 underline-offset-4">{error}</p>}
      </div>
    </form>
  );
}
