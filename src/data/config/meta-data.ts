import { SITE_URL } from "@/data/config/constants";
import { personalInfo } from "@/data/profile/personal-info";

const v = "";

export const metaDetails = {
  metadataBase: new URL(SITE_URL),
  title: `${personalInfo.name} - ${personalInfo.title}`,
  description: personalInfo.about,
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  publisher: personalInfo.name,
  keywords: [
    "Nitish Kumar", "Full Stack Developer", "React Developer",
    "Next.js Developer", "UI Developer", "Frontend Developer",
    "JavaScript Developer", "TypeScript Developer", "Node.js Developer",
    "Web Developer", "Portfolio", "Demo", "Software Engineer"
  ],

  openGraph: {
    title: `${personalInfo.name} - ${personalInfo.title}`,
    description: personalInfo.about,
    url: "/",
    siteName: `${personalInfo.name} Portfolio`,
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} - ${personalInfo.title}`,
    description: personalInfo.about,
    creator: "@example",
  },

  alternates: {
    canonical: "/",
  },

  robots: {
    index: false,
    follow: false,
  },

  icons: {
    icon: [
      { url: `/icon-192x192.png${v}`, sizes: "192x192", type: "image/png" },
      { url: `/icon-512x512.png${v}`, sizes: "512x512", type: "image/png" },
      { url: `/favicon-32x32.png${v}`, sizes: "32x32", type: "image/png" },
      { url: `/favicon-16x16.png${v}`, sizes: "16x16", type: "image/png" },
      { url: `/favicon.ico${v}`, sizes: "any" },
      { url: `/logo.svg${v}`, type: "image/svg+xml" }
    ],
    apple: [
      { url: `/apple-touch-icon.png${v}`, sizes: "180x180", type: "image/png" }
    ],
    other: [
      { rel: "mask-icon", url: `/logo.svg${v}`, color: "#09475C" }
    ]
  },
  manifest: "/site.webmanifest",
};

export const viewPortDetails = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#09475C" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" }
  ],
};