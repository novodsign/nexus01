import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Preloader } from "@/components/ui/preloader";

import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { NoiseOverlay } from "@/components/ui/noise-overlay";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXUS Event Space • Аренда пространства для мероприятий в СПб",
  description: "NEXUS Event Space — 800 м² многофункционального пространства для мероприятий в центре Санкт-Петербурга.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className={cn(inter.variable, "antialiased min-h-screen flex flex-col bg-background text-foreground")}>
        <SmoothScroll />
        <NoiseOverlay />
        <Preloader />
        <Header />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
