import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SITE } from "@/lib/content";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Nexora Labs — Mobile App, Web & AI Development Company", template: "%s | Nexora Labs" },
  description: "We design and build mobile apps, web platforms, e-commerce stores and AI solutions for startups and businesses. Fixed quotes, 100% code ownership, launch in weeks.",
  keywords: ["app development company", "mobile app development", "web development agency", "AI development", "MVP development", "UI/UX design"],
  openGraph: { type: "website", siteName: SITE.name, url: SITE.url },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a1633" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  description: SITE.tagline,
  areaServed: "Worldwide",
  serviceType: ["Mobile app development", "Web development", "AI development", "UI/UX design", "E-commerce development"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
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
