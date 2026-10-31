import type { Metadata, Viewport } from "next";
import { BRAND } from "@/config/brand";
import { SERVICES } from "@/config/content";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp";
import { HEADING_FONTS, inter } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.url),
  title: { default: BRAND.seo.title, template: `%s | ${BRAND.name}` },
  description: BRAND.seo.description,
  keywords: BRAND.seo.keywords,
  openGraph: { type: "website", siteName: BRAND.name, url: BRAND.url },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: BRAND.colors.dark };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: BRAND.name,
  url: BRAND.url,
  email: BRAND.email,
  ...(BRAND.phone ? { telephone: BRAND.phone } : {}),
  ...(BRAND.address ? { address: BRAND.address } : {}),
  description: BRAND.tagline,
  areaServed: "Worldwide",
  serviceType: SERVICES.map((s) => s.title),
  sameAs: Object.values(BRAND.socials).filter(Boolean),
};

// The three brand colours drive the whole palette (see globals.css).
const brandVars = `:root{--brand:${BRAND.colors.primary};--accent:${BRAND.colors.accent};--dark:${BRAND.colors.dark}}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const heading = HEADING_FONTS[BRAND.headingFont] ?? HEADING_FONTS.jakarta;
  return (
    <html lang="en" className={`${inter.variable} ${heading.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: brandVars }} />
      </head>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
