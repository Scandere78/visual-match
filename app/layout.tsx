import type { Metadata } from "next";
import "./globals.css";
import { LANG_INIT_SCRIPT } from "@/components/lang/toggle-lang";

export const metadata: Metadata = {
  title: "Visual Match — L'agence experte de la mise en relation en Visual Merchandising",
  description:
    "Nous mettons en relation des marques avec des experts en Visual Merchandising, pour des missions sur mesure, partout en France.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="font-sans">
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_INIT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
