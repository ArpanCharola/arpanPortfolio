import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Bricolage_Grotesque, Hanken_Grotesk, Instrument_Serif, Geist_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Loader from "@/components/layout/Loader";
import ResumePill from "@/components/layout/ResumePill";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${bricolage.variable} ${hanken.variable} ${instrument.variable} ${geistMono.variable} font-sans`}>
      <Loader />
      <Header />
      <main id="main">
        <Component {...pageProps} />
      </main>
      <Footer />
      <ResumePill />
    </div>
  );
}
