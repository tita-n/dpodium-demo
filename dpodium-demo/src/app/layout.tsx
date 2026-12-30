import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Work_Sans } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://dpodium-demo.vercel.app";
const PHONE = "+234 806 497 6977";
const PHONE_CLEAN = "2348064976977";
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
        url: "/og-image.svg",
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
    images: ["/og-image.svg"],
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
  themeColor: "#14100F",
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
      className={`${instrumentSerif.variable} ${workSans.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="icon"
          href="/favicon.svg"
          type="image/svg+xml"
          sizes="any"
        />
        <meta name="theme-color" content="#14100F" />
      </head>
      <body
        className="min-h-full flex flex-col bg-ink text-bone font-body antialiased"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:p-4 focus:bg-ink-2 focus:text-bone focus:rounded"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
