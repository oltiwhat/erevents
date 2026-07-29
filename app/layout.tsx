import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { BackToTop } from "@/components/BackToTop";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://erevents.com"),
  title: {
    default: "Erevents – Premium Wedding Planning in Kosovo",
    template: "%s | Erevents",
  },
  description:
    "Erevents helps couples living abroad organize their dream wedding in Kosovo. From venue booking to decoration, photography, catering, and legal coordination — we handle every detail so you can enjoy your special day stress-free.",
  keywords: [
    "wedding planning Kosovo",
    "destination wedding Kosovo",
    "wedding planner Kosovo",
    "Albanian wedding abroad",
    "wedding planning Switzerland",
    "wedding planning Germany",
    "wedding planning Austria",
    "Kosovo wedding venue",
    "luxury wedding Kosovo",
    "wedding coordinator Kosovo",
  ],
  authors: [{ name: "Erevents" }],
  creator: "Erevents",
  publisher: "Erevents",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://erevents.com",
    siteName: "Erevents",
    title: "Erevents – Premium Wedding Planning in Kosovo",
    description:
      "We Plan Your Dream Wedding in Kosovo While You're Abroad. From the first idea to the final dance, Erevents manages every detail.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Erevents Wedding Planning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Erevents – Premium Wedding Planning in Kosovo",
    description:
      "We Plan Your Dream Wedding in Kosovo While You're Abroad. Stress-free wedding planning for the diaspora.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF6F0" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="font-body antialiased">
        <LoadingScreen />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CookieBanner />
        <BackToTop />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}