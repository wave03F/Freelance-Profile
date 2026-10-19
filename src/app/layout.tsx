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
  title: "Freelance Backend Developer — NestJS, TypeScript, PostgreSQL",
  description:
    "Freelance backend developer specializing in NestJS, TypeScript, PostgreSQL, REST API development, backend troubleshooting, and maintainable backend architecture.",
  keywords: [
    "freelance backend developer",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "REST API development",
    "backend troubleshooting",
    "API fixes",
    "backend architecture",
  ],
  openGraph: {
    title: "Freelance Backend Developer — NestJS, TypeScript, PostgreSQL",
    description:
      "REST API development, backend troubleshooting, and maintainable backend architecture with NestJS, TypeScript, and PostgreSQL.",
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
