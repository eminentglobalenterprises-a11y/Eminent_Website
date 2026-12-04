import type { Metadata } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { PageFx } from "@/components/PageFx";
import { E_PATH } from "@/components/Icon";

// self-hosted by next/font: Archivo with its width axis (for Archivo Expanded), Instrument Serif for accents
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" });

export const metadata: Metadata = {
  title: { default: "Eminent Global Enterprises LLP", template: "%s · Eminent Global Enterprises" },
  description: "The parent company behind Happenstance Outlets in Kerala, Eufora Silver, Eminent Business Studio and a growing family of businesses.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable}`}>
      <body>
        <div className="pre" aria-hidden="true">
          <svg viewBox="10 10 82 80"><path d={E_PATH} /></svg>
          <p>Eminent Global Enterprises</p>
        </div>
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
        <PageFx />
      </body>
    </html>
  );
}
