import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteAnalytics } from "../components/site-analytics";
import "../components/gallery/showcase.css";

const display = localFont({ src: "./fonts/PlayfairDisplay.woff", weight: "400 900", display: "swap", variable: "--font-display" });
const body = localFont({ src: "./fonts/Montserrat.woff", weight: "100 900", display: "swap", variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cabanasdorio.com.br"),
  title: "Cabanas em Alfredo Wagner, SC | Cabanas do Rio",
  description:
    "Conheça a Cabana do Rio e o Mirante do Caeté. Dois refúgios entre a mata, a madeira e o rio em Alfredo Wagner, Santa Catarina. Planeje sua estadia.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Cabanas do Rio | Seu refúgio em Alfredo Wagner",
    description:
      "Dois refúgios. A natureza em comum. Conheça as cabanas e planeje sua próxima pausa em Santa Catarina.",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/cabanadorio/cabana-do-rio-rio-01.jpeg",
        width: 900,
        height: 1600,
        alt: "Rio cercado pela natureza em Alfredo Wagner",
      },
    ],
  },
  verification: {
    google: "F_kZJ9YgiO560Zalo2GJWFyLBytH7DXQbral2v3238Y",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${display.variable} ${body.variable}`}>{children}<SiteAnalytics /></body>
    </html>
  );
}
