import type { Metadata } from "next";
import { Geist, Geist_Mono, Archivo_Black } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* Matches the hero's display stack (Archivo Black) so the oversized
   section headings render in the same face across the whole page. */
const archivoBlack = Archivo_Black({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Backend & Cloud Developer — Freelance Portfolio",
  description:
    "Freelance Backend & Cloud Developer. REST APIs, databases, AWS cloud. Available for hire — view projects, skills, and experience.",
  keywords: [
    "freelance",
    "backend developer",
    "cloud developer",
    "NestJS",
    "AWS",
    "REST API",
    "hire me",
    "portfolio",
  ],
  openGraph: {
    title: "Backend & Cloud Developer — Freelance Portfolio",
    description:
      "Freelance Backend & Cloud Developer available for hire. REST APIs, databases, AWS cloud.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${archivoBlack.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
