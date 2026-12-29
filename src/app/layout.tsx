import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAISON ÉLAN — Luxury Hair, Beauty & Styling House",
  description:
    "Beauty, composed differently. An expression of individuality, a celebration of craftsmanship, and a more considered approach to hair, beauty, bridal styling and bespoke salon rituals.",
  keywords: [
    "luxury salon",
    "hair design",
    "balayage studio",
    "bridal beauty",
    "editorial hair styling",
    "Maison Élan",
    "boutique beauty house",
  ],
  openGraph: {
    title: "MAISON ÉLAN — Beauty, composed differently.",
    description:
      "A contemporary luxury beauty house combining artistic hair styling, dimensional colour, sophisticated rituals and personalised experiences.",
    type: "website",
    locale: "en_IN",
    siteName: "MAISON ÉLAN",
  },
  twitter: {
    card: "summary_large_image",
    title: "MAISON ÉLAN — Luxury Hair, Beauty & Styling House",
    description: "Where considered styling meets individual expression.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="bg-[#F0E9DC] text-[#241A1D] font-sans antialiased overflow-x-clip selection:bg-[#743347] selection:text-[#F0E9DC]">
        {children}
      </body>
    </html>
  );
}
