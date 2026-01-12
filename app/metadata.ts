import { Metadata } from "next"
import { bio } from "@/data/bio"

export const siteMetadata: Metadata = {
  title: {
    default: `${bio.name} - Full Stack Developer`,
    template: `%s | ${bio.name}`,
  },
  description: bio.summary,
  keywords: [
    "Full Stack Developer",
    "MERN Stack",
    "React Developer",
    "Node.js Developer",
    "Next.js Developer",
    "Web Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Portfolio",
    "Software Engineer",
  ],
  authors: [
    {
      name: bio.name,
      url: bio.linkedin,
    },
  ],
  creator: bio.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://your-portfolio.vercel.app", // Update with your domain
    title: `${bio.name} - Full Stack Developer`,
    description: bio.summary,
    siteName: `${bio.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${bio.name} - Full Stack Developer`,
    description: bio.summary,
    creator: "@yourhandle", // Update with your Twitter handle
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
}

