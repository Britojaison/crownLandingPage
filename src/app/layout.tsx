import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cinco Crown | 2 & 3 BHK Luxury Homes in Kalapatti, Coimbatore",
  description:
    "A Kingdom Called Home. Discover Cinco Crown in Kalapatti, Coimbatore — 118 thoughtfully planned 2 & 3 BHK residences on five floors, 1 min from SVB IT Park and 5 min from Avinashi Road. Starting from ₹89 lakhs*. RERA: TNRERA/11/BLG/0374/2026.",
  keywords: [
    "Cinco Crown",
    "Cinco India",
    "Kalapatti apartments",
    "Coimbatore luxury homes",
    "2 BHK Kalapatti",
    "3 BHK Kalapatti",
    "SVB IT Park apartments",
    "TNRERA/11/BLG/0374/2026",
  ],
  openGraph: {
    title: "Cinco Crown | A Kingdom Called Home",
    description:
      "118 luxury 2 & 3 BHK homes in Kalapatti, Coimbatore. Starting from ₹89 lakhs*. Save up to ₹6.4 lakhs*.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-ivory text-espresso overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
