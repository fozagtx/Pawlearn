import type { Metadata, Viewport } from "next";
import { Funnel_Display, Inter } from "next/font/google";

import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const funnel = Funnel_Display({ variable: "--font-funnel", subsets: ["latin"], weight: "600" });

const description = "The tutor that preps you on your wrong answers.";

export const metadata: Metadata = {
  // Vercel sets this to the live address, which the share picture needs.
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: { default: "Pawlearn", template: "%s | Pawlearn" },
  description,
  openGraph: { title: "Pawlearn", description, siteName: "Pawlearn", type: "website" },
  twitter: { card: "summary_large_image" },
};

// The page shrinks when the number keypad opens, so the scene stays above it.
export const viewport: Viewport = { interactiveWidget: "resizes-content" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${funnel.variable} h-full scroll-smooth antialiased motion-reduce:scroll-auto`} data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
