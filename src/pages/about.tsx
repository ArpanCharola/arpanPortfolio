import Head from "next/head";
import AboutTimeline from "@/components/about/AboutTimeline";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About | Arpan Charola</title>
        <meta name="description" content="Fullstack Developer with 4+ months production experience, building software and motion-driven sites. B.Tech IT, Marwadi University." />
      </Head>
      <AboutTimeline />
    </>
  );
}
