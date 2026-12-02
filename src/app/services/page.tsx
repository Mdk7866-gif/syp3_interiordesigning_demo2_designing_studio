import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { studio } from "@/data/studio";

export const metadata: Metadata = {
  title: "Services",
  description: "Interior design services from Designing Studio.",
};

const services = [
  {
    title: "Interior design",
    text: "Room-by-room design from the first layout through finishes, furniture, and light.",
  },
  {
    title: "Space planning",
    text: "Plans that fit storage, kitchens, and quiet rooms where a household actually uses them.",
  },
  {
    title: "Turnkey execution",
    text: "One team carries the drawings through the site so the finished rooms stay aligned.",
  },
  {
    title: "Renovation",
    text: "Updates that keep what still works and replace what does not.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-8 pb-10 sm:pt-10">
      <p className="rise text-xs tracking-[0.28em] text-accent uppercase">Offer</p>
      <h1 className="rise mt-3 font-display text-4xl leading-tight tracking-tight sm:text-6xl lg:text-7xl">Services</h1>
      <p className="rise mt-4 max-w-xl text-base leading-7 text-muted">
        Sample services for this demo. The studio hours are {studio.hours}.
      </p>
      <ol className="mt-12">
        {services.map((service, index) => (
          <li key={service.title} className="border-t border-line">
            <Reveal>
              <div className="grid gap-3 py-8 sm:grid-cols-[6rem_1fr] sm:items-baseline">
                <span className="font-display text-3xl text-accent">0{index + 1}</span>
                <div>
                  <h2 className="font-display text-3xl leading-tight sm:text-4xl">{service.title}</h2>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-muted">{service.text}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-sm text-muted">
        Call{" "}
        <a href={`tel:${studio.phoneTel}`} className="text-foreground underline">
          {studio.phoneDisplay}
        </a>{" "}
        or see the{" "}
        <Link href="/projects" className="text-foreground underline">
          projects
        </Link>
        .
      </p>
    </div>
  );
}
