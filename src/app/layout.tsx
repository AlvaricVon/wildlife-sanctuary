import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { AdoptionProvider } from "@/context/AdoptionContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wildlife Sanctuary — Virtual Tour for Endangered Species",
  description:
    "Jelajahi sanctuary digital untuk hewan-hewan paling langka di dunia. Pelajari, lindungi, dan adopsi virtual untuk mendukung konservasi nyata.",
  keywords: [
    "endangered species",
    "wildlife conservation",
    "hewan langka",
    "virtual sanctuary",
    "konservasi",
  ],
  openGraph: {
    title: "Wildlife Sanctuary — Virtual Tour for Endangered Species",
    description: "A digital sanctuary for the world's rarest animals",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="antialiased">
        <LanguageProvider>
          <AdoptionProvider>
            <div className="relative min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </AdoptionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
