import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/site";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LanguageProvider } from "@/lib/i18n/provider";
import { MainRegion } from "@/components/layout/main-region";
import { SkipLink } from "@/components/layout/skip-link";
import { plexThai } from "./fonts/plex-thai";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: SITE.ogImage,
        width: 1536,
        height: 1024,
        alt: "Luxury beauty boutique interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // HTML แบบ static เป็นภาษาอังกฤษเสมอ provider เปลี่ยน lang/data-lang หลัง hydrate (R04)
    <html lang="en" data-lang="en" className={plexThai.variable}>
      <body className="grain bg-ivory font-sans text-ink">
        <LanguageProvider>
          <SkipLink />
          <SmoothScroll>
            <Header />
            <MainRegion>{children}</MainRegion>
            <Footer />
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
