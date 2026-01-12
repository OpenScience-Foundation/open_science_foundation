import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Open Science Foundation - Advancing Science Through Openness",
  description: "We believe scientific knowledge is a global commons. Supporting open tools, transparent workflows, and research practices that accelerate discovery for the public good.",
  keywords: "open science, research, collaboration, transparency, reproducibility, digital twins, precision medicine",
  authors: [{ name: "Open Science Foundation" }],
  openGraph: {
    title: "Open Science Foundation",
    description: "Advancing science through openness",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
