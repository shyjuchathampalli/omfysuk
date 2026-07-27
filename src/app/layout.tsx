import '../styles/tokens.css'
import './globals.css'
import { Sora, Inter } from 'next/font/google'
import type { ReactNode } from "react"

import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

import { usePathname } from "next/navigation";

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata = {
  title: "OMFYS UK",
  description:
    "OMFYS builds intelligent AI platforms for regulatory compliance, governance automation, and operational decision-making across UK regulated sectors.",

  keywords: [
    "OMFYS",
    "Regulatory Compliance UK",
    "AI Compliance Platform",
    "UKVI Compliance",
    "Automation",
    "Governance AI",
  ],

  authors: [{ name: "OMFYS Technologies UK Ltd." }],

  metadataBase: new URL("https://omfys.co.uk"),

  openGraph: {
    title: "OMFYS UK",
    description:
      "AI Platform for Regulatory Compliance in the UK. Automate governance, compliance, and decision-making.",
    url: "https://omfys.co.uk",
    siteName: "OMFYS",
    images: [
      {
        url: "/og-image.png", // 👉 add this in /public
        width: 1200,
        height: 630,
        alt: "OMFYS UK",
      },
    ],
    locale: "en_GB",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "OMFYS UK",
    description:
      "AI Platform for Regulatory Compliance in the UK.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  themeColor: "#14265B",
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${inter.variable} font-body bg-dark text-white`}>

        {/* Navbar (overlay on hero) */}
        <Navbar />

        {/* Page Content */}
        <main>
          {children}
        </main>

        {/* Footer */}
        <Footer />

      </body>
    </html>
  )
}