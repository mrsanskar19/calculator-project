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

// Comprehensive SEO and Open Graph Support
export const metadata: Metadata = {
  title: {
    default: "Taken Idea | Premium Online Calculators & Precision Tools",
    template: "%s | Taken Idea"
  },
  description: "Explore Taken Idea, a premium suite of online tools including calculators for BMI, Tip splitting, Investment compounding, Loan EMIs, Income Tax estimations, Profit margins, and random password generation.",
  metadataBase: new URL("https://takenidea.com"), // Placeholder domain for valid OG base resolution
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Taken Idea | Premium Online Calculators & Precision Tools",
    description: "Explore Taken Idea, a premium suite of online tools including calculators for BMI, Tip splitting, Investment compounding, Loan EMIs, Income Tax estimations, Profit margins, and random password generation.",
    url: "https://takenidea.com",
    siteName: "Taken Idea",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Taken Idea - Premium online tools",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taken Idea | Premium Online Calculators & Precision Tools",
    description: "Explore Taken Idea, a premium suite of online tools including calculators for BMI, Tip splitting, Investment compounding, Loan EMIs, Income Tax estimations, Profit margins, and random password generation.",
    images: ["/og-image.png"],
    creator: "@takenidea",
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
      <body className="min-h-full flex flex-col bg-slate-50 text-[#0a192f]">
        <Navbar />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
