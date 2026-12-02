import Link from "next/link";
import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Sample interior projects shown by Designing Studio.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-8 pb-10 sm:pt-10">
      <p className="rise text-xs tracking-[0.28em] text-accent uppercase">Portfolio</p>
      <h1 className="rise mt-3 font-display text-4xl leading-tight tracking-tight sm:text-6xl lg:text-7xl">Projects</h1>
      <p className="rise mt-4 max-w-xl text-base leading-7 text-muted">
        The same sample homes, framed so each one stands apart.
      </p>
      <ul className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
        {projects.map((project, index) => {
          const cover = project.images[0];
          return (
            <li key={project.slug} className="border border-line">
              <Reveal>
                <Link href={`/projects/${project.slug}`} className="group block">
                  <div className="overflow-hidden">
                    <Photo
                      src={cover.src}
                      alt={cover.alt}
                      width={cover.width}
                      height={cover.height}
                      priority={index < 2}
                      crop
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h2 className="font-display text-3xl">{project.name}</h2>
                    <p className="mt-2 text-sm text-muted">
                      {project.size ? `${project.category} · ${project.size}` : project.category}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-muted">{project.summary}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
