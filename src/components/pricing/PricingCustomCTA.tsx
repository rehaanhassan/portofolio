"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { buildEnquiryHref } from "@/data/pricing";

export function PricingCustomCTA() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden"
      aria-labelledby="custom-pricing-heading"
    >
      <motion.div
        className="absolute inset-0 scale-110"
        style={reduceMotion ? undefined : { y: imageY }}
      >
        <Image
          src="/images/hero/teamwork.webp"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          aria-hidden
        />
      </motion.div>
      <div className="absolute inset-0 bg-navy/74" />
      <div className="grain opacity-25" />

      <div className="container-wide relative section-pad py-28 md:py-36">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow text-white/55">Custom projects</p>
            <h2
              id="custom-pricing-heading"
              className="display-md mt-5 text-white"
            >
              Every project is different.
            </h2>
            <p className="mt-5 max-w-xl text-base text-white/72 md:text-lg">
              Need something beyond the packages above? Let&apos;s build a
              photography and videography package around your vision.
            </p>
            <Button
              href={buildEnquiryHref({ packageId: "custom", model: "custom" })}
              variant="light"
              className="mt-8"
            >
              Get a custom quote
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
