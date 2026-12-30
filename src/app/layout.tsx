import type { Metadata, Viewport } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://dpodium-demo.vercel.app";
const PHONE = "+234 806 497 6977";
const PHONE_CLEAN = "+2348064976977";
const ADDRESS = "31b Aromire Ave, Ikeja, 101233, Lagos, Nigeria";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "D'Podium International Event Centre | Event Venue in Ikeja, Lagos",
    template: "%s | D'Podium International Event Centre",
  },
  description:
    "Premium event venue in Ikeja, Lagos. A large multi-purpose hall with VIP lounges, kitchenette, food court and dessert studio. Open 24 hours. Rated 4.4 from 1,481 reviews.",
  keywords: [
    "event venue Lagos",
    "Ikeja event centre",
    "wedding venue Lagos",
    "party venue Ikeja",
    "corporate event venue Lagos",
    "D'Podium International Event Centre",
  ],
  authors: [{ name: "Vertex Studio" }],
  creator: "Vertex Studio",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: SITE_URL,
    siteName: "D'Podium International Event Centre",
    title:
      "D'Podium International Event Centre | Event Venue in Ikeja, Lagos",
    description:
      "Premium event venue in Ikeja, Lagos. Large multi-purpose hall, VIP lounges, kitchenette, food court. Open 24 hours.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "D'Podium International Event Centre",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "D'Podium International Event Centre | Event Venue in Ikeja, Lagos",
    description:
      "Premium event venue in Ikeja, Lagos. Open 24 hours. Rated 4.4 from 1,481 reviews.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a1a1a",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${lora.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="icon"
          href="/favicon.svg"
          type="image/svg+xml"
          sizes="any"
        />
        <link
          rel="icon"
          href="/favicon.ico"
          type="image/x-icon"
        />
        <link
          rel="apple-touch-icon"
          href="/apple-touch-icon.png"
        />
        <meta name="theme-color" content="#1a1a1a" />
      </head>
      <body
        className={`${inter.variable} ${lora.variable} min-h-full flex flex-col bg-charcoal-50 text-charcoal-800 font-body`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:p-4 focus:bg-charcoal focus:text-white focus:rounded"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
