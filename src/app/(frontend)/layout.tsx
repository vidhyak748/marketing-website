import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { MotionProvider } from "@/components/motion/motion-provider";
import { Footer } from "@/Footer/Component";
import { Header } from "@/Header/Component";

// Sans: headings + body. Serif (italic): emphasised words in headings.
const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Absolute base for link-preview images: explicit site URL, else Vercel's production domain, else local dev.
const siteUrl =
  process.env.NEXT_PUBLIC_SERVER_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: { type: 'website', siteName: 'Vidhya K', locale: 'en_IN' },
  twitter: { card: 'summary_large_image' },
  // Site-wide fallback; the home page's own title/description come from its `meta` fixture via generateMetadata.
  title: "Vidhya K · Consultant Psychologist & Therapist",
  description:
    "Compassionate, personalised psychological support for individuals and adolescents, in Malayalam or English.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", plusJakarta.variable, instrumentSerif.variable, geistMono.variable)}
    >
      <body className="min-h-full flex flex-col">
        {/* Safety net: if JS never runs, reveal-animated content must not stay hidden. */}
        <noscript>
          <style>{"[data-m]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <MotionProvider>
          <Header />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
