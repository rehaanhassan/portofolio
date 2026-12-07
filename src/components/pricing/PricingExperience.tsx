"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { PricingPackages } from "@/components/pricing/PricingPackages";
import { PricingToggle } from "@/components/pricing/PricingToggle";
import type { PricingModel } from "@/data/pricing";

export function PricingExperience() {
  const [model, setModel] =
    useState<Exclude<PricingModel, "custom">>("one-off");

  return (
    <>
      <section
        className="relative isolate overflow-hidden bg-primary pt-28 text-white md:pt-32"
        aria-labelledby="pricing-heading"
      >
        <div className="absolute inset-0" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_15%,rgba(255,255,255,0.28),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_10%_80%,rgba(8,15,36,0.28),transparent_60%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/80 to-primary" />
          <div className="grain" />
        </div>

        <div className="container-full relative z-10 pb-16 md:pb-20">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow text-white/70">Services & Pricing</p>
              <h1
                id="pricing-heading"
                className="display-xl mt-5 max-w-[12ch] text-white"
              >
                Great stories. Clear pricing.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
                From capturing individual moments to creating consistent content
                for your business, find a package that works for you.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-10">
              <PricingToggle value={model} onChange={setModel} tone="light" />
            </div>
          </Reveal>
        </div>

        <div className="pointer-events-none relative z-0 h-10 bg-gradient-to-b from-transparent to-soft md:h-14" />
      </section>

      <section
        className="relative overflow-hidden bg-soft pb-[var(--space-section)]"
        aria-labelledby="packages-heading"
      >
        <div className="container-full">
          <PricingPackages model={model} />
        </div>
      </section>
    </>
  );
}
