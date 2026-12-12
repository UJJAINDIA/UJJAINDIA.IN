import type { Metadata, Viewport } from "next";
import { Sora, Manrope } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/Floating";
import { EnquiryModal } from "@/components/EnquiryModal";
import { Loader } from "@/components/Loader";
import { Interactions, Cursor } from "@/components/Interactions";
import { JsonLd } from "@/components/JsonLd";
import { Pwa } from "@/components/Pwa";
import { ThemeBar } from "@/components/ThemeBar";
import { themeBootScript } from "@/lib/themes";
import { PHP_MODE } from "@/lib/php";
import { organizationLd } from "@/lib/seo";
import { site } from "@/data/site";
import "./globals.css";

const display = Sora({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Software Development & Digital Transformation`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: site.url, title: `${site.name} | ${site.tagline}`, description: site.description },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.tagline}`, description: site.description },
  robots: { index: true, follow: true },
  appleWebApp: { capable: true, title: site.name, statusBarStyle: "default" },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = { themeColor: "#d7151f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        {PHP_MODE && <script src="/api/theme.php" />}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <JsonLd data={organizationLd()} />
        <Loader />
        <ThemeBar />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <FloatingActions />
        <EnquiryModal />
        <Interactions />
        <Cursor />
        <Pwa />
      </body>
    </html>
  );
}
