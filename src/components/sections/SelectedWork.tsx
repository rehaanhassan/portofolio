"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type PortfolioProject } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function SelectedWork() {
  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-soft section-pad"
      aria-labelledby="portfolio-heading"
    >
      <p
        aria-hidden
        className="decorative-type absolute top-8 right-[-2%] text-[clamp(5rem,16vw,12rem)] text-white/70"
      >
        WORK
      </p>

      <div className="container-full relative">
        <Reveal>
          <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-primary">Selected work</p>
              <h2 id="portfolio-heading" className="display-md mt-4 text-navy">
                Frames that hold a story.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted md:text-base md:text-right">
              Featured event photography from recent community and workspace
              coverage — real moments, natural light.
            </p>
          </div>
        </Reveal>

        <div className="space-y-10 md:space-y-16 lg:space-y-20">
          {projects.map((project, index) => (
            <ProjectRow
              key={project.slug}
              project={project}
              index={index}
              featured
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({
  project,
  index,
  featured,
  reverse,
}: {
  project: PortfolioProject;
  index: number;
  featured?: boolean;
  reverse?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const number = String(index + 1).padStart(2, "0");

  return (
    <Reveal>
      <article
        className={cn(
          "group grid items-end gap-5 md:gap-8",
          featured
            ? "md:grid-cols-1"
            : reverse
              ? "md:grid-cols-[0.9fr_1.1fr]"
              : "md:grid-cols-[1.1fr_0.9fr]",
        )}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <Link
          href={`/portfolio/${project.slug}`}
          className={cn(
            "focus-ring relative block",
            !featured && reverse && "md:order-2",
          )}
        >
          <div
            className={cn(
              "media-frame relative overflow-hidden rounded-[1.1rem] md:rounded-[1.35rem]",
              featured ? "aspect-[16/9] lg:aspect-[21/9]" : "aspect-[4/3]",
            )}
          >
            <Image
              src={project.coverImage}
              alt={`${project.title} — project cover`}
              fill
              priority={index === 0}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              sizes={
                featured
                  ? "100vw"
                  : "(max-width: 768px) 100vw, 60vw"
              }
            />
            {project.previewVideo ? (
              <video
                className={cn(
                  "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
                  hovered ? "opacity-100" : "opacity-0",
                )}
                src={project.previewVideo}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent opacity-80" />
          </div>
        </Link>

        <div
          className={cn(
            "flex items-start justify-between gap-4 md:items-end",
            !featured && reverse && "md:order-1 md:flex-row-reverse md:text-right",
            featured && "md:max-w-3xl",
          )}
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="font-display text-sm font-bold tracking-[-0.02em] text-primary">
                {number}
              </span>
              <span className="text-xs font-medium tracking-[0.12em] text-muted uppercase">
                {project.category}
              </span>
            </div>
            <h3 className="font-display mt-2 text-[clamp(1.7rem,3vw,2.6rem)] leading-[0.95] font-bold tracking-[-0.04em] text-navy">
              <Link
                href={`/portfolio/${project.slug}`}
                className="focus-ring rounded-sm transition-colors hover:text-primary"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-muted">
              {project.location} · {project.year}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted/90 md:text-base">
              {project.summary}
            </p>
          </div>

          <Link
            href={`/portfolio/${project.slug}`}
            className="focus-ring inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white"
            aria-label={`Open ${project.title}`}
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
