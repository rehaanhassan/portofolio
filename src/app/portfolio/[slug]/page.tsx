import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [{ url: project.coverImage }],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="bg-white pt-28 md:pt-32">
      <article className="container-full pb-24">
        <Reveal>
          <Link
            href="/#portfolio"
            className="focus-ring inline-flex items-center gap-2 text-sm font-medium text-navy/65 transition-colors hover:text-navy"
          >
            <ArrowLeft size={16} />
            Back to portfolio
          </Link>

          <p className="eyebrow mt-10 text-primary">{project.category}</p>
          <h1 className="display-lg mt-4 max-w-4xl text-navy">{project.title}</h1>
          <p className="mt-4 text-sm text-muted md:text-base">
            {project.location} · {project.year}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {project.description}
          </p>
        </Reveal>

        <Reveal delay={0.08} variant="mask">
          <div className="media-frame relative mt-12 aspect-[16/9] overflow-hidden rounded-[1.15rem] md:rounded-[1.4rem]">
            <Image
              src={project.coverImage}
              alt={`${project.title} cover`}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1440px) 100vw, 1440px"
            />
          </div>
        </Reveal>

        <div className="mt-6 columns-1 gap-6 md:mt-8 md:columns-2">
          {project.media.map((item, index) => {
            const isPortrait = item.orientation === "portrait";

            return (
              <Reveal
                key={`${item.src}-${index}`}
                delay={Math.min(index * 0.04, 0.18)}
                variant="mask"
                className="mb-6 break-inside-avoid"
              >
                <figure
                  className={cn(
                    "media-frame relative overflow-hidden rounded-[1.1rem] md:rounded-[1.25rem]",
                    isPortrait ? "aspect-[3/4]" : "aspect-[3/2]",
                  )}
                >
                  {item.type === "video" ? (
                    <video
                      className="h-full w-full object-cover"
                      controls
                      playsInline
                      preload="metadata"
                      poster={item.poster ?? project.coverImage}
                    >
                      <source src={item.src} type="video/mp4" />
                    </video>
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  )}
                </figure>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 md:flex-row md:items-end">
            <div>
              <h2 className="display-md text-navy">Want something similar?</h2>
              <p className="mt-3 max-w-md text-muted">
                Tell me about your date, location and the feeling you want to
                capture.
              </p>
            </div>
            <Button href="/#contact" variant="ink">
              Start an enquiry
            </Button>
          </div>
        </Reveal>
      </article>
    </main>
  );
}
