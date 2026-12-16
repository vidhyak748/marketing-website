import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Analytics } from "@/components/analytics/analytics";
import { MotionProvider } from "@/components/motion/motion-provider";
import { Footer } from "@/Footer/Component";
import { Header } from "@/Header/Component";
import { siteUrl } from "@/lib/site-url";
import { openGraphDefaults } from "@/utilities/generateMeta";
import { getGlobal } from "@/utilities/getGlobal";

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

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getGlobal("siteSettings");
  const googleVerification = settings.seo?.googleVerification?.trim();

  return {
    // Absolute base for canonical URLs and link-preview images.
    metadataBase: new URL(siteUrl),
    openGraph: openGraphDefaults,
    twitter: { card: "summary_large_image" },
    // Site-wide fallback; each page's own title/description come from its SEO tab (see utilities/generateMeta).
    title: "Vidhya K · Online Psychologist in Kerala",
    description:
      "Online counselling in Malayalam and English with Vidhya K, Consultant Psychologist & Therapist, for adults and adolescents.",
    // Search Console ownership tag, from Site settings → SEO & Google.
    ...(googleVerification && { verification: { google: googleVerification } }),
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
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
        {/* Google Analytics + cookie banner; renders nothing until a Measurement ID is set in Site settings. */}
        <Analytics />
      </body>
    </html>
  );
}
