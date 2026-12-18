import Head from "next/head";
import SkillsGrid from "@/components/skills/SkillsGrid";

export default function SkillsPage() {
  return (
    <>
      <Head>
        <title>Skills | Arpan Charola</title>
        <meta name="description" content="Tools Arpan Charola ships with: fullstack, programming, AI/ML, cloud, tooling and deployment." />
      </Head>
      <SkillsGrid />
    </>
  );
}
