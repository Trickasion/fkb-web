import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FKB Dekorasyon | İzmir Tadilat, Mimarlık, İnşaat",
  description:
    "Ege Bölgesi'nde estetik, sağlam ve modern yaşam alanları: anahtar teslim tadilat, iç mimari, dış cephe ve peyzaj.",
  openGraph: {
    title: "FKB Dekorasyon",
    locale: "tr_TR",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-white font-sans text-slate-800 antialiased">{children}</body>
    </html>
  );
}
