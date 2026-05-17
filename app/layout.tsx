import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VoltPro Electrical | Licensed Electrician Ahmedabad | Solar Installation Gujarat",
  description:
    "Licensed electrician in Ahmedabad & Surat. Residential, commercial & solar installations. Safety certified. WhatsApp: +91 98989 77777",
  keywords:
    "electrician Ahmedabad, solar installation Gujarat, electrical contractor Surat, licensed electrician near me, EV charger installation Ahmedabad",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-[#f8fafc] antialiased">{children}</body>
    </html>
  );
}
