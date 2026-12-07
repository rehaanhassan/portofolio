export const siteConfig = {
  name: "Rehaan",
  legalName: "Rehaan Media",
  title: "Rehaan — Photography & Videography",
  description:
    "Independent photographer and videographer in the United Kingdom. Professional photography and videography that captures what matters.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_GB",
  email: "hello@rehaan.media",
  phone: "+44 7700 900123",
  location: "United Kingdom",
  social: {
    instagram: "https://instagram.com",
    vimeo: "https://vimeo.com",
    linkedin: "https://linkedin.com",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#services", label: "Services" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#about", label: "About" },
] as const;