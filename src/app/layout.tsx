import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nahfunk – WhatsApp-Anzeigen mit KI",
  description:
    "Erstelle Werbeanzeigen mit KI-Text und versende sie automatisch per WhatsApp an deine opt-in Kundenliste. WhatsApp-Marketing für lokale Betriebe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={inter.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
