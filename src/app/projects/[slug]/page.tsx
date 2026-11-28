import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return { title: project.name, description: project.summary };
}

function ProjectFallback() {
  return <div className="mx-auto min-h-[50vh] w-full max-w-6xl px-5 pt-32" aria-hidden="true" />;
}

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<ProjectFallback />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto w-full max-w-6xl px-5 pt-28 pb-10">
      <Link href="/projects" className="text-sm text-muted">
        All projects
      </Link>
      <p className="rise mt-6 text-xs tracking-[0.28em] text-accent uppercase">{project.category}</p>
      <h1 className="rise mt-3 font-display text-5xl tracking-tight sm:text-7xl">{project.name}</h1>
      {project.size ? <p className="mt-4 text-sm text-muted">{project.size}</p> : null}
      <p className="mt-6 max-w-2xl text-base leading-7">{project.description}</p>
      <ul className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
        {project.images.map((image, index) => (
          <li key={image.src} className="overflow-hidden bg-[#141414] md:relative md:aspect-[4/3]">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              priority={index === 0}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-auto w-full md:absolute md:inset-0 md:h-full md:w-full md:object-cover"
            />
          </li>
        ))}
      </ul>
    </article>
  );
}
