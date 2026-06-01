import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Calculix | Premium Free Calculators & Online Tools Suite",
    template: "%s | Calculix"
  },
  description: "Explore Calculix, a premium open suite of 23 free calculators, generators, and productivity tools designed to streamline financial calculations, startup runways, e-commerce, and business creation.",
  metadataBase: new URL("https://CALCULIX.sanskarut.qzz.io"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Calculix | Premium Free Calculators & Online Tools Suite",
    description: "Explore Calculix, a premium open suite of 23 free calculators, generators, and productivity tools designed to streamline financial calculations, startup runways, e-commerce, and business creation.",
    url: "https://CALCULIX.sanskarut.qzz.io",
    siteName: "Calculix",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Calculix - Premium Calculator Suite",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Calculix | Premium Free Calculators & Online Tools Suite",
    description: "Explore Calculix, a premium open suite of 23 free calculators, generators, and productivity tools designed to streamline financial calculations, startup runways, e-commerce, and business creation.",
    images: ["/og-image.png"],
    creator: "@calculix",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 transition-colors duration-300">
        <Navbar />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
