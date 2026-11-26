import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Design System University",
  description: "Curriculum & community to support how you design at scale.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark h-full">
      <body className="bg-[#0c0c0c] text-white font-sans min-h-full flex flex-col selection:bg-red-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
