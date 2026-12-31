import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"
import { siteUrl } from "@/lib/site"
import portfolioData from "@/data/portfolio.json"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap"
})

const { personal } = portfolioData
const basePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? ""
const pageTitle = `${personal.name} | 3D Portfolio`

export const metadata: Metadata = {
  title: pageTitle,
  description: `${personal.name} is a computer science student and AI developer. Explore Echo, RadLens AI, Haven, ScoutCode AI, OjoIQ, and her technical experience.`,
  alternates: { canonical: siteUrl },
  keywords: [personal.name, personal.title, ...personal.specializations],
  authors: [{ name: personal.name }],
  openGraph: {
    title: pageTitle,
    description: personal.tagline,
    type: "website",
    url: siteUrl,
  },
  icons: {
    icon: [
      {
        url: `${basePath}/icon-light-32x32.png`,
        media: "(prefers-color-scheme: light)",
      },
      {
        url: `${basePath}/icon-dark-32x32.png`,
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: `${basePath}/icon.svg`,
        type: "image/svg+xml",
      },
    ],
    apple: `${basePath}/apple-icon.png`,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
