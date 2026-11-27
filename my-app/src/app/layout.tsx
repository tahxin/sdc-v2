import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { site } from "@/lib/site-data";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s — ${site.name}`,
  },
  description: site.shortDescription,
  keywords: ["JKKNIU", "SDC", "student club", "university", "Bangladesh"],
  openGraph: {
    title: `${site.name} | Student Development Club`,
    description: "Empowering students through innovation, leadership, and community.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${interTight.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-[#0a0a0a] font-sans text-white antialiased selection:bg-[#e63b2e] selection:text-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}