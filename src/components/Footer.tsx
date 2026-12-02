import Link from "next/link";
import { FacebookIcon } from "@/components/social_media_icon/facebook";
import { InstagramIcon } from "@/components/social_media_icon/instagram";
import { LinkedInIcon } from "@/components/social_media_icon/linkedin";
import { studio } from "@/data/studio";

const links = [
  { href: "/home", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
] as const;

const icons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  LinkedIn: LinkedInIcon,
} as const;

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-[#100e0c] pb-24">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-display text-3xl">Designing Studio</p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
            An animated demo of the same sample interiors, built to feel louder than the quiet studio site.
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.22em] text-accent uppercase">Visit</p>
          <address className="mt-3 text-sm leading-6 not-italic">{studio.address}</address>
          <p className="mt-3 text-sm text-muted">{studio.hours}</p>
          <p className="mt-3 text-sm">
            <a href={`tel:${studio.phoneTel}`}>{studio.phoneDisplay}</a>
          </p>
          <p className="mt-1 text-sm">
            <a href={`mailto:${studio.email}`}>{studio.email}</a>
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.22em] text-accent uppercase">Follow</p>
          <ul className="mt-4 flex gap-3">
            {studio.socials.map((social) => {
              const Icon = icons[social.label as keyof typeof icons];
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label}, ${social.handle}`}
                    className="block h-10 w-10"
                  >
                    <Icon />
                  </a>
                </li>
              );
            })}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-muted">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="px-5 text-xs text-muted">© 2026 Designing Studio</p>
    </footer>
  );
}
