import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";

import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { Toaster } from "@/registry/instrument/ui/toast";
import { TooltipProvider } from "@/registry/instrument/ui/tooltip";

import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains" });
// Departure Mono by Helena Zhang, SIL OFL 1.1 (app/fonts/DepartureMono-OFL.txt). Drawn on an 11px grid:
// use it at 11, 16.5, 22 or 33px so its pixels stay whole.
const departure = localFont({ src: "./fonts/DepartureMono-Regular.woff2", weight: "400", variable: "--font-departure", display: "swap" });

export const metadata: Metadata = {
  title: "Fieldkit",
  description: "Aluminum, pixels and one orange key. A TP-7-inspired component registry for shadcn/ui.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} ${departure.variable}`}>
      <body className="min-h-dvh bg-canvas text-ink antialiased">
        <TooltipProvider>
          <SiteNav />
          {children}
          <SiteFooter />
          <Toaster />
        </TooltipProvider>
      </body>
    </html>
  );
}
