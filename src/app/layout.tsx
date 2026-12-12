import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans, Offside } from "next/font/google";
import "./globals.css";
import LiquidBackground from "@/components/LiquidBackground";
import Loading from "./loading";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const offside = Offside({
  weight: '400',
  variable: "--font-offside",
  subsets: ['latin'],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.com"),

  title: {
    default: "NiTechSolutionz | Modern Website Development Agency",
    template: "%s | NiTechSolutionz",
  },

  description:
    "NiTechSolutionz builds modern, responsive, and high-performance websites for businesses. We develop professional business portfolios, healthcare, education, real estate, and custom websites.",

  applicationName: "NiTechSolutionz",

  keywords: [
    "NiTechSolutionz",
    "website development company",
    "web development agency India",
    "business website development",
    "business portfolio website",
    "hospital website development",
    "healthcare website design",
    "education website development",
    "real estate website development",
    "responsive website design",
    "custom website development",
    "modern website design",
    "Next.js website development",
  ],

  authors: [
    { name: "NiTechSolutionz" },
  ],

  creator: "NiTechSolutionz",
  publisher: "NiTechSolutionz",

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "NiTechSolutionz",
    title: "NiTechSolutionz | Build Your Digital Presence",
    description:
      "We build modern, responsive, and high-performance websites that help businesses establish their digital presence and grow online.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NiTechSolutionz - Modern Website Development Agency",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "NiTechSolutionz | Modern Website Development",
    description:
      "Professional, responsive, and modern websites for growing businesses.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },

  category: "technology",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={` ${jakarta.variable} ${offside.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Loading />
        <LiquidBackground />
        {children}
      </body>
    </html>
  );
}
