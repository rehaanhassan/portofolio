"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function CinematicCTA() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const typeX = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden"
      aria-labelledby="cinematic-heading"
    >
      <motion.div
        className="absolute inset-0 scale-110"
        style={reduceMotion ? undefined : { y: imageY }}
      >
        <Image
          src="/images/projects/community-coworking/workspace-overview.webp"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          aria-hidden
        />
      </motion.div>
      <div className="absolute inset-0 bg-navy/72" />
      <div className="grain opacity-25" />

      <motion.p
        aria-hidden
        className="decorative-type absolute top-1/2 left-1/2 w-[150%] -translate-x-1/2 -translate-y-1/2 text-center text-[clamp(4.5rem,18vw,13rem)] text-white/[0.06]"
        style={reduceMotion ? undefined : { x: typeX }}
      >
        CAPTURE
      </motion.p>

      <div className="container-wide relative section-pad py-28 text-center md:py-36">
        <Reveal>
          <p className="eyebrow text-white/55">Next project</p>
          <h2
            id="cinematic-heading"
            className="display-md mx-auto mt-5 max-w-3xl text-white"
          >
            Let&apos;s make something worth watching twice.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base text-white/72 md:text-lg">
            Share a few details about your event or brief and I&apos;ll come back
            with availability and a clear next step.
          </p>
          <Button href="/#contact" variant="light" className="mt-8">
            Enquire about a project
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
