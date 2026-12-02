import Link from "next/link";
import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Home",
  description: "Designing Studio, an animated interior design demo.",
};

export default function HomePage() {
  const hero = projects[0];
  const featured = projects.slice(0, 4);
  const names = projects.map((project) => project.name);

  return (
    <div>
      <section className="relative min-h-[100svh] overflow-hidden">
        <Photo
          src={hero.images[0].src}
          alt={hero.images[0].alt}
          width={hero.images[0].width}
          height={hero.images[0].height}
          priority
          cover
          sizes="100vw"
          className="drift"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/10" />
        <div className="relative z-20 flex min-h-[calc(100svh-4.5rem)] flex-col justify-end px-5 pt-20 pb-16 sm:px-8 sm:pb-20">
          <p className="rise text-xs tracking-[0.35em] text-accent uppercase">Pune interior studio</p>
          <h1 className="rise mt-4 max-w-4xl font-display text-5xl leading-[1.08] font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
            Rooms that
            <span className="block">move with you.</span>
          </h1>
          <p className="rise mt-6 max-w-md text-base leading-7 text-foreground/90" style={{ animationDelay: "180ms" }}>
            A louder look at the same sample homes. Open a project, or start with the work moving across the page.
          </p>
          <Link
            href="/projects"
            className="rise mt-8 inline-flex w-fit bg-accent px-5 py-3 text-sm font-medium text-background"
            style={{ animationDelay: "280ms" }}
          >
            See the projects
          </Link>
        </div>
      </section>

      <div className="overflow-hidden border-y border-line">
        <div className="marquee-track flex w-max gap-10 py-4">
          {[...names, ...names].map((name, index) => (
            <span key={`${name}-${index}`} className="font-display text-2xl tracking-tight text-foreground/80">
              {name}
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
        <Reveal>
          <p className="text-xs tracking-[0.28em] text-accent uppercase">Selected</p>
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-6xl">Four rooms to start.</h2>
        </Reveal>
        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featured.map((project, index) => {
            const cover = project.images[0];
            return (
              <li key={project.slug}>
                <Reveal>
                  <Link href={`/projects/${project.slug}`} className="group block overflow-hidden">
                    <div className="overflow-hidden">
                      <Photo
                        src={cover.src}
                        alt={cover.alt}
                        width={cover.width}
                        height={cover.height}
                        priority={index === 0}
                        crop
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="transition duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-4 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs tracking-[0.2em] text-muted uppercase">0{index + 1}</p>
                        <h3 className="mt-1 font-display text-3xl">{project.name}</h3>
                      </div>
                      <span className="text-sm text-accent">Open</span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
