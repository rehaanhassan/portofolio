import Link from "next/link";
import {
  InstagramIcon,
  LinkedInIcon,
  VimeoIcon,
} from "@/components/ui/SocialIcons";
import { navLinks, siteConfig } from "@/lib/site";

const footerLinks = [
  ...navLinks,
  { href: "/#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-footer text-white">
      <div className="container-full border-b border-white/10 pt-16 pb-14">
        <div className="grid gap-12 md:grid-cols-[1.3fr_0.85fr_0.85fr]">
          <div>
            <p className="font-display text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">
              {siteConfig.name}
              <span className="text-primary">.</span>
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60 md:text-base">
              Independent photography and videography across the United Kingdom —
              crafted for moments that deserve to be remembered well.
            </p>
          </div>

          <div>
            <p className="eyebrow text-white/40">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="focus-ring rounded-md text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/40">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="focus-ring rounded-md hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="focus-ring rounded-md hover:text-white"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>{siteConfig.location}</li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteConfig.social.instagram}
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/8 text-white transition-colors hover:bg-white/15"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={siteConfig.social.vimeo}
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/8 text-white transition-colors hover:bg-white/15"
                aria-label="Vimeo"
                target="_blank"
                rel="noreferrer"
              >
                <VimeoIcon size={18} />
              </a>
              <a
                href={siteConfig.social.linkedin}
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/8 text-white transition-colors hover:bg-white/15"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-full flex flex-col gap-2 py-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.legalName}. All rights
          reserved.
        </p>
        <p>Photography & videography · United Kingdom</p>
      </div>
    </footer>
  );
}