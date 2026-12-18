import Head from "next/head";
import Story from "@/components/story/Story";

export default function Home() {
  return (
    <>
      <Head>
        <title>Arpan Charola — Software Developer</title>
        <meta name="description" content="Fullstack Developer with 4+ months production experience, building software and motion-driven sites. B.Tech IT, Marwadi University." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Story />
    </>
  );
}
