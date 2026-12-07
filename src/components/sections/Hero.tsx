"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Play } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { fadeUp, staggerChildren } from "@/lib/motion";
import { HeroCollage } from "@/components/hero/HeroCollage";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 70, damping: 18, mass: 0.6 });
  const springY = useSpring(pointerY, { stiffness: 70, damping: 18, mass: 0.6 });
  const glowX = useTransform(springX, [-0.5, 0.5], [-40, 40]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.2]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  useEffect(() => {
    if (reduceMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      pointerX.set(x);
      pointerY.set(y);
    };
    const onLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [pointerX, pointerY, reduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-x-clip overflow-y-visible bg-primary pt-28 text-white md:pt-32"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0" aria-hidden>
        <Image
          src="/images/projects/community-coworking/workspace-overview.webp"
          alt=""
          fill
          priority
          className="object-cover opacity-30 mix-blend-luminosity"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(255,255,255,0.28),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_15%_80%,rgba(8,15,36,0.35),transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/75 to-primary" />
        <div className="grain" />
        <motion.div
          className="absolute top-[12%] left-[58%] h-[34vw] w-[34vw] rounded-full bg-white/15 blur-3xl"
          style={reduceMotion ? undefined : { x: glowX }}
        />
      </div>

      <div className="container-full relative z-10">
        <div className="grid items-center gap-5 sm:gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6 xl:gap-10">
          <motion.div
            className="relative z-20 max-w-3xl pb-2 lg:pb-8 xl:pb-12"
            style={reduceMotion ? undefined : { opacity: headlineOpacity }}
            variants={staggerChildren}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
          >
            <motion.p className="eyebrow mb-5 text-white/70" variants={fadeUp}>
              Photography & Videography · UK
            </motion.p>

            <motion.h1
              id="hero-heading"
              className="display-xl max-w-[11ch] text-white"
              variants={fadeUp}
            >
              Life through a different lens.
            </motion.h1>

            <motion.p
              className="mt-6 max-w-md text-base leading-relaxed text-white/80 md:text-lg"
              variants={fadeUp}
            >
              Independent photography and film for people and brands who care
              how a moment feels — not just how it looks.
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap items-center gap-3"
              variants={fadeUp}
            >
              <Link
                href="/#pricing"
                className="focus-ring inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-soft"
              >
                View pricing
              </Link>
              <Link
                href="/#portfolio"
                className="focus-ring inline-flex items-center rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Selected work
              </Link>
              <Link
                href="/#showreel"
                className="focus-ring group inline-flex items-center gap-3 rounded-full border border-white/35 px-3 py-2 pr-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy transition-transform group-hover:scale-105">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
                Showreel
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            ref={sceneRef}
            className="relative z-30 mx-auto flex w-full max-w-[560px] items-center justify-center sm:max-w-[640px] lg:mx-0 lg:mb-[-1.5rem] lg:max-w-none"
            style={reduceMotion ? undefined : { y: sceneY }}
          >
            <div className="relative aspect-[1.05/1] w-full max-w-[760px] sm:aspect-[1.1/1] lg:aspect-[1.15/1] lg:max-w-[880px] xl:max-w-[920px]">
              <HeroCollage
                pointerX={springX}
                pointerY={springY}
                reduceMotion={!!reduceMotion}
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none relative z-0 h-10 bg-gradient-to-b from-transparent to-white md:h-14" />
    </section>
  );
}
