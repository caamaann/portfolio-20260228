import { socialLinks } from "@/lib/data";

/**
 * Canonical site URL used for metadata, OG images, robots & sitemap.
 * Override via NEXT_PUBLIC_SITE_URL; falls back to the Vercel production
 * domain, then localhost for local dev.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const siteConfig = {
  name: "Muhammad Salman Al Hafizh",
  role: "Fullstack Engineer",
  description:
    "Software Engineer specializing in Frontend Web Development. Building scalable, enterprise-grade web applications with React.js and Next.js.",
  url: siteUrl,
  email: socialLinks.email,
  links: {
    linkedin: socialLinks.linkedin,
    github: socialLinks.github,
  },
} as const;
