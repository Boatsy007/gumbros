import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { business } from "@/config/business";
import { allowIndexing, siteUrl } from "@/config/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  axes: ["wdth"],
});

const title = "Red Gum Firewood Delivery in Gippsland | Gippsland Firewood";
const description =
  "Premium seasoned red gum firewood delivered across Traralgon, Morwell, Maffra, Heyfield, Cowwarr and surrounds. Sold by the cubic metre with free delivery. One-off orders or a monthly winter subscription.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${business.name}` },
  description,
  applicationName: business.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "/",
    siteName: business.name,
    title: "Don't stay frozen this winter. | Gippsland Firewood",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Don't stay frozen this winter. | Gippsland Firewood",
    description,
  },
  robots: allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f8f5f0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-charcoal focus:px-5 focus:py-3 focus:text-cream"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
