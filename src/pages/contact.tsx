import Head from "next/head";
import ContactForm from "@/components/contact/ContactForm";
import DirectLinks from "@/components/contact/DirectLinks";

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact | Arpan Charola</title>
        <meta name="description" content="Get in touch with Arpan Charola about a project, role or collaboration." />
      </Head>
      <div className="pt-28 pb-24 md:pt-32">
        <div className="mx-auto max-w-[1240px] px-5 md:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Contact</p>
          <h1 className="mt-4 max-w-4xl font-display text-6xl font-bold leading-[0.95] tracking-tight md:text-8xl">
            Let&apos;s work <span className="font-serif font-normal italic text-accent">together</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Have a project, role or idea in mind? Send a note and I will get back to you.
          </p>
          <div className="mt-14 grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
            <ContactForm />
            <DirectLinks />
          </div>
        </div>
      </div>
    </>
  );
}
