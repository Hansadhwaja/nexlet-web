import type { Metadata } from "next"
import { Geist_Mono, Inter, IBM_Plex_Sans } from "next/font/google"
import { Toaster } from "sonner"

import "./globals.css"

import Footer from "@/components/layout/Footer"
import Navbar from "@/components/layout/Navbar"
import { ThemeProvider } from "@/components/theme-provider"
import { companyConfig } from "@/config/company"
import { cn } from "@/lib/utils"

const ibmPlexSansHeading = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(companyConfig.app.url),

  title: {
    default: companyConfig.seo.title,
    template: companyConfig.seo.titleTemplate,
  },

  description: companyConfig.seo.description,
  keywords: [...companyConfig.seo.keywords],
  applicationName: companyConfig.app.name,

  openGraph: {
    siteName: companyConfig.company.name,
    title: companyConfig.seo.title,
    description: companyConfig.seo.socialDescription,
    url: companyConfig.app.url,
    locale: companyConfig.seo.locale,
    type: "website",
    images: [
      {
        url: companyConfig.branding.ogImage,
        width: 1200,
        height: 630,
        alt: `${companyConfig.company.name} | ${companyConfig.company.tagline}`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: companyConfig.seo.title,
    description: companyConfig.seo.socialDescription,
    images: [companyConfig.branding.ogImage],
  },

  icons: {
    icon: companyConfig.branding.favicon,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang={companyConfig.app.defaultLocale}
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
        ibmPlexSansHeading.variable
      )}
    >
      <body>
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>

        <Toaster position="top-right" richColors />
      </body>
    </html>
  )
}
