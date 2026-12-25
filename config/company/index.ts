
import { LegalSectionData } from "@/types/Legal"

export const companyConfig = {
  company: {
    name: "NexLet",
    legalName: "NexLet",
    tagline: "Learn Together. Grow Together.",
    description:
      "A student peer-learning community where learners connect, collaborate, share knowledge, and grow together.",
    foundedYear: 2026,
  },

  app: {
    name: "NexLet",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    launchStatus: "coming-soon" as "coming-soon" | "live",
    defaultLocale: "en",
    supportedLocales: ["en"],
  },

  contact: {
    email: "hello@nexlet.example.com",
    supportEmail: "support@nexlet.example.com",
    phone: "",
    address: {
      street: "",
      city: "",
      state: "",
      country: "India",
      postalCode: "",
    },
  },

  branding: {
    logo: "/logo.png",
    logoDark: "/logo-dark.png",
    favicon: "/favicon.ico",
    ogImage: "/images/nexlet-og.png",
  },

  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
    x: "",
  },

  routes: {
    home: "/",
    about: "/about",
    login: "/login",
    signup: "/signup",
    onboarding: "/onboarding",
    dashboard: "/dashboard",
    circles: "/circles",
    sessions: "/sessions",
    explore: "/explore",
    settings: "/settings",
    privacyPolicy: "/privacy-policy",
    termsOfService: "/terms",
  },

  seo: {
    title: "NexLet | Learn Together. Grow Together.",
    titleTemplate: "%s | NexLet",

    description:
      "Discover your learning community with NexLet. Connect with students who share your interests, join learning circles, collaborate on projects, and grow your skills together.",

    socialDescription:
      "A student peer-learning community to connect, collaborate, and grow together.",

    keywords: [
      "NexLet",
      "peer learning",
      "student community",
      "learning circles",
      "collaborative learning",
      "student collaboration",
      "online learning community",
      "study groups",
      "skill development",
    ],

    locale: "en_IN",
    language: "en",
  },

  business: {
    type: "Peer Learning Community",
    serviceAreas: ["India"],
    currency: "INR",
    currencySymbol: "₹",
  },

  launch: {
    showAnnouncement: true,
    announcementText: "Build your learning community with NexLet.",
    waitlistEnabled: false,
    waitlistSuccessMessage:
      "You're on the list! We'll notify you when NexLet launches.",
  },

  ui: {
    defaultTheme: "light" as "light" | "dark" | "system",
    enableDarkMode: true,
  },

  copyright: {
    startYear: 2026,
    holder: "NexLet",
    text: "All rights reserved.",
  },

  legal: {
    privacyPolicy: {
      title: "Privacy Policy",
      description:
        "Learn how NexLet collects, uses, stores, and protects your personal information.",
      path: "/privacy-policy",
      lastUpdated: "2026-12-15",
      sections: [] satisfies LegalSectionData[],
    },

    termsOfService: {
      title: "Terms of Service",
      description:
        "Review the terms and conditions for accessing and using NexLet.",
      path: "/terms",
      lastUpdated: "2026-12-15",
      sections: [] satisfies LegalSectionData[],
    },
  },
} as const
