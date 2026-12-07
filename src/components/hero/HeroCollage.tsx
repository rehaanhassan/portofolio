"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  motion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";
import { easeEditorial } from "@/lib/motion";

type CollageFrame = {
  id: string;
  href: string;
  title: string;
  src: string;
  alt: string;
  className: string;
  aspect: string;
  rotate: number;
  depth: number;
  floatAmp: number;
  floatDuration: number;
  floatDelay: number;
  z: number;
  sizes: string;
  priority?: boolean;
};

/**
 * Editorial collage sourced from the curated v2 hero set.
 * teamwork.webp is the dominant landscape plane; the two portraits float as
 * overlapping supports with distinct parallax depths.
 */
const frames: CollageFrame[] = [
  {
    id: "teamwork",
    href: "/portfolio/community-coworking",
    title: "Community Co-working",
    src: "/images/hero/teamwork.webp",
    alt: "A group collaborating around a laptop in a bright co-working space",
    className:
      "left-[6%] top-[20%] w-[86%] sm:left-[8%] sm:top-[18%] sm:w-[80%] lg:left-[6%] lg:top-[16%] lg:w-[82%]",
    aspect: "aspect-[3/2]",
    rotate: -2.4,
    depth: 14,
    floatAmp: 5,
    floatDuration: 8.2,
    floatDelay: 0.05,
    z: 18,
    sizes: "(max-width: 1024px) 78vw, 520px",
    priority: true,
  },
  {
    id: "window-lit",
    href: "/portfolio/community-coworking",
    title: "Community Co-working",
    src: "/images/hero/window-lit-workspace.webp",
    alt: "Someone working by a sunlit window in a shared workspace",
    className:
      "left-[-2%] top-[2%] w-[40%] sm:left-[-3%] sm:top-[0%] sm:w-[36%] lg:left-[-5%] lg:top-[-2%] lg:w-[38%]",
    aspect: "aspect-[3/4]",
    rotate: 7.2,
    depth: 28,
    floatAmp: 9,
    floatDuration: 6.6,
    floatDelay: 0.28,
    z: 34,
    sizes: "(max-width: 1024px) 38vw, 240px",
    priority: true,
  },
  {
    id: "portrait",
    href: "/portfolio/community-coworking",
    title: "Community Co-working",
    src: "/images/hero/two-person-portrait.webp",
    alt: "Two people smiling together during a community event",
    className:
      "right-[-2%] bottom-[0%] w-[44%] sm:right-[-1%] sm:bottom-[2%] sm:w-[40%] lg:right-[-4%] lg:bottom-[1%] lg:w-[42%]",
    aspect: "aspect-[3/4]",
    rotate: -5.8,
    depth: 22,
    floatAmp: 7,
    floatDuration: 7.4,
    floatDelay: 0.42,
    z: 40,
    sizes: "(max-width: 1024px) 42vw, 260px",
    priority: true,
  },
];

type HeroCollageProps = {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  reduceMotion: boolean;
};

export function HeroCollage({
  pointerX,
  pointerY,
  reduceMotion,
}: HeroCollageProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div
      className="relative mx-auto h-full w-full"
      aria-label="Editorial photography collage"
    >
      {/* Soft depth plate behind the stack */}
      <div
        aria-hidden
        className="absolute inset-[12%] rounded-[1.5rem] bg-white/10 blur-2xl"
      />

      {frames.map((frame) => (
        <CollageFrameCard
          key={frame.id}
          frame={frame}
          pointerX={pointerX}
          pointerY={pointerY}
          reduceMotion={reduceMotion}
          hoveredId={hoveredId}
          onHoverStart={() => setHoveredId(frame.id)}
          onHoverEnd={() =>
            setHoveredId((current) => (current === frame.id ? null : current))
          }
        />
      ))}
    </div>
  );
}

function CollageFrameCard({
  frame,
  pointerX,
  pointerY,
  reduceMotion,
  hoveredId,
  onHoverStart,
  onHoverEnd,
}: {
  frame: CollageFrame;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  reduceMotion: boolean;
  hoveredId: string | null;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const isHovered = hoveredId === frame.id;
  const isDimmed = hoveredId !== null && !isHovered;

  const parallaxX = useTransform(
    pointerX,
    [-0.5, 0.5],
    [frame.depth, -frame.depth],
  );
  const parallaxY = useTransform(
    pointerY,
    [-0.5, 0.5],
    [frame.depth * 0.62, -frame.depth * 0.62],
  );
  const springX = useSpring(parallaxX, {
    stiffness: 90,
    damping: 20,
    mass: 0.55,
  });
  const springY = useSpring(parallaxY, {
    stiffness: 90,
    damping: 20,
    mass: 0.55,
  });

  return (
    <motion.div
      className={cn("absolute origin-center will-change-transform", frame.className)}
      style={{
        zIndex: isHovered ? 50 : frame.z,
        x: reduceMotion ? 0 : springX,
        y: reduceMotion ? 0 : springY,
      }}
    >
      <motion.div
        className="origin-center"
        initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
        animate={
          reduceMotion
            ? {
                opacity: isDimmed ? 0.72 : 1,
                scale: isHovered ? 1.03 : 1,
                rotate: frame.rotate,
              }
            : {
                opacity: isDimmed ? 0.58 : 1,
                scale: isHovered ? 1.055 : 1,
                rotate: isHovered ? frame.rotate * 0.28 : frame.rotate,
                y: [0, -frame.floatAmp, frame.floatAmp * 0.35, 0],
              }
        }
        transition={
          reduceMotion
            ? { duration: 0.25 }
            : {
                opacity: { duration: 0.35 },
                scale: { duration: 0.45, ease: easeEditorial },
                rotate: { duration: 0.5, ease: easeEditorial },
                y: {
                  duration: frame.floatDuration,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: frame.floatDelay,
                },
              }
        }
        onHoverStart={onHoverStart}
        onHoverEnd={onHoverEnd}
      >
        <Link
          href={frame.href}
          className={cn(
            "focus-ring group relative block overflow-hidden rounded-[0.7rem] outline-offset-4 transition-[box-shadow,transform] duration-500 md:rounded-[0.95rem]",
            "ring-1 ring-white/30",
            isHovered
              ? "shadow-[0_36px_70px_rgba(8,15,36,0.48)]"
              : "shadow-[0_22px_44px_rgba(8,15,36,0.32)]",
          )}
          aria-label={`View project: ${frame.title}`}
          onFocus={onHoverStart}
          onBlur={onHoverEnd}
        >
          <div
            className={cn(
              "relative overflow-hidden rounded-[inherit] bg-navy/20",
              frame.aspect,
            )}
          >
            <motion.div
              className="absolute inset-0"
              animate={
                reduceMotion ? undefined : { scale: isHovered ? 1.07 : 1.02 }
              }
              transition={{ duration: 0.7, ease: easeEditorial }}
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                priority={frame.priority}
                className="object-cover"
                sizes={frame.sizes}
              />
            </motion.div>

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/20 via-transparent to-white/[0.06] opacity-80 transition-opacity duration-500 group-hover:opacity-30"
              aria-hidden
            />
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}
