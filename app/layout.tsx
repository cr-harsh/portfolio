import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://harshbhuteja.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Harsh Bhuteja — AI-Integrated Full Stack Developer",
    template: "%s — Harsh Bhuteja",
  },
  description:
    "Portfolio of Harsh Bhuteja, an AI-integrated full stack developer building MERN applications powered by LangChain, RAG, and LLM agents.",
  keywords: [
    "Harsh Bhuteja",
    "Full Stack Developer",
    "AI Developer",
    "MERN Stack",
    "LangChain",
    "RAG",
    "Generative AI Developer",
    "React Developer India",
  ],
  authors: [{ name: "Harsh Bhuteja", url: siteUrl }],
  creator: "Harsh Bhuteja",
  openGraph: {
    title: "Harsh Bhuteja — AI-Integrated Full Stack Developer",
    description:
      "Full-stack MERN applications powered by LangChain, RAG, and LLM agents.",
    url: siteUrl,
    siteName: "Harsh Bhuteja",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Bhuteja — AI-Integrated Full Stack Developer",
    description:
      "Full-stack MERN applications powered by LangChain, RAG, and LLM agents.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
