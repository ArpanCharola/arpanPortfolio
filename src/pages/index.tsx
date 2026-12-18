import Head from "next/head";
import Hero from "@/components/home/Hero";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Arpan Charola | Software Developer</title>
        <meta
          name="description"
          content="Arpan Charola's portfolio: software, fullstack and frontend development, and AI-integrated projects."
        />
      </Head>
      <Hero />
    </>
  );
}
