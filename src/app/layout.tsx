import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://moyosorecodes.github.io"),
  title: {
    default: "Moyosore Festus-Olaleye, Software Engineer",
    template: "%s | Moyosore Festus-Olaleye",
  },
  description:
    "Backend and full-stack software engineer working in TypeScript, Node.js, NestJS and C#/.NET. Payments, ledgers, event-driven systems, React and React Native.",
  keywords: [
    "full-stack engineer",
    "React developer",
    "Next.js",
    "NestJS",
    "TypeScript",
    "Node.js",
    "C# .NET developer",
    "backend engineer",
  ],
  authors: [{ name: "Moyosore Festus-Olaleye" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://moyosorecodes.github.io",
    siteName: "Moyosore Festus-Olaleye, Software Engineer",
    title: "Moyosore Festus-Olaleye, Software Engineer",
    description:
      "Backend and full-stack software engineer working in TypeScript and C#.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moyosore Festus-Olaleye, Software Engineer",
    description:
      "Backend and full-stack software engineer working in TypeScript and C#.",
  },
  alternates: {
    canonical: "https://moyosorecodes.github.io",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
