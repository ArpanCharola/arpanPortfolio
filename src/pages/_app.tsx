import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Geist, Inter, Geist_Mono } from "next/font/google";

const serif = Geist({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const sansB = Inter({ subsets: ["latin"], variable: "--font-sans-b", display: "swap" });
const jetbrains = Geist_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${serif.variable} ${sansB.variable} ${jetbrains.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}
