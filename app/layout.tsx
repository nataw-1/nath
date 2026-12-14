import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteProviders } from "@/components/site-providers";
import { InitializingScreen } from "@/components/initializing-screen";
import { PageTransition } from "@/components/page-transition";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: { default: "NATHAN — Building systems for what comes next", template: "%s — NATHAN" },
  description: "Nathan is an independent builder and founder exploring software, AI, Web3, research, and new systems through Ahadu Labs.",
  applicationName: "NATHAN",
  openGraph: {
    type: "website",
    siteName: "NATHAN",
    title: "NATHAN — Building systems for what comes next",
    description: "A portfolio of Nathan’s work and interests across software, AI, Web3, and research.",
  },
  twitter: {
    card: "summary",
    title: "NATHAN — Building systems for what comes next",
    description: "A portfolio of Nathan’s work and interests across software, AI, Web3, and research.",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetBrainsMono.variable}`} suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <InitializingScreen />
        <SiteProviders>
          <SiteHeader />
          <PageTransition>{children}</PageTransition>
          <SiteFooter />
        </SiteProviders>
      </body>
    </html>
  );
}
