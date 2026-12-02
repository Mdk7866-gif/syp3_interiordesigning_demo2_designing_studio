import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { FacebookIcon } from "@/components/social_media_icon/facebook";
import { InstagramIcon } from "@/components/social_media_icon/instagram";
import { LinkedInIcon } from "@/components/social_media_icon/linkedin";
import { studio } from "@/data/studio";

export const metadata: Metadata = {
  title: "About",
  description: "About Designing Studio and founder Arvind Kulkarni.",
};

const icons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  LinkedIn: LinkedInIcon,
} as const;

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-8 pb-10 sm:pt-10">
      <p className="rise text-xs tracking-[0.28em] text-accent uppercase">Studio</p>
      <h1 className="rise mt-3 max-w-3xl font-display text-4xl leading-tight tracking-tight sm:text-6xl lg:text-7xl">
        Built in Pune. Shown here in motion.
      </h1>
      <section className="mt-12 grid grid-cols-1 items-start gap-8 sm:grid-cols-[240px_1fr] lg:grid-cols-[300px_1fr]">
        <figure>
          <Photo
            src="/founder-arvind-kulkarni.webp"
            alt="Arvind Kulkarni, founder, in the studio"
            width={780}
            height={1108}
            priority
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 240px, 100vw"
          />
          <figcaption className="mt-3 text-sm text-muted">Arvind Kulkarni, Founder</figcaption>
        </figure>
        <div className="max-w-2xl space-y-5 text-base leading-7">
          <p>
            Arvind Kulkarni is the sample founder for this demo. He studied architecture in Pune,
            practised for nearly thirty years, and still reviews drawings before they leave the studio.
          </p>
          <p>
            The photographs are stand-ins from the earlier demo. They are not completed jobs of this
            studio. The address, phone, and social accounts below are placeholders.
          </p>
          <address className="text-sm leading-6 not-italic text-muted">{studio.address}</address>
          <p className="text-sm text-muted">{studio.hours}</p>
          <p className="text-sm">
            <a href={`tel:${studio.phoneTel}`} className="underline">
              {studio.phoneDisplay}
            </a>
            <span className="mx-2 text-muted">·</span>
            <a href={`mailto:${studio.email}`} className="underline">
              {studio.email}
            </a>
          </p>
          <ul className="flex gap-3">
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
        </div>
      </section>
      <div className="mt-12 overflow-hidden border border-line">
        <iframe
          title="Map showing the studio in Shivajinagar, Pune"
          src={studio.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-72 w-full sm:h-96"
        />
      </div>
    </div>
  );
}
