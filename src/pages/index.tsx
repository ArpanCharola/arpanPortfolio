import Head from 'next/head';
import Nav from '@/components/layout/Nav';
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

const HomePage = () => {
  return (
    <>
      <Head>
        <title>Arpan Charola | Software Developer & AI/ML Engineer</title>
        <meta name="description" content="Arpan Charola's Portfolio: Fullstack Development, AI/ML, and Core Java Projects." />
      </Head>
      
      <main className="min-h-screen bg-[#F4F2EE] text-[#1A1A1A] font-sans">
        <Nav />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
        {/* Footer goes here later */}
      </main>
    </>
  );
};

export default HomePage;