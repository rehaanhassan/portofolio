"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { PricingPackages } from "@/components/pricing/PricingPackages";
import { PricingToggle } from "@/components/pricing/PricingToggle";
import type { PricingModel } from "@/data/pricing";

export function Pricing() {
  const [model, setModel] =
    useState<Exclude<PricingModel, "custom">>("one-off");

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-soft section-pad"
      aria-labelledby="home-pricing-heading"
    >
      <p
        aria-hidden
        className="decorative-type absolute top-8 right-[-2%] text-[clamp(5rem,16vw,12rem)] text-white/70"
      >
        RATES
      </p>

      <div className="container-full relative">
        <Reveal>
          <div className="mb-8 flex flex-col gap-6 md:mb-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-primary">Services & Pricing</p>
              <h2
                id="home-pricing-heading"
                className="display-md mt-4 text-navy"
              >
                Great stories. Clear pricing.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                From capturing individual moments to creating consistent content
                for your business, find a package that works for you.
              </p>
            </div>

            <Link
              href="/pricing"
              className="focus-ring shrink-0 text-sm font-semibold text-navy underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              View full pricing page
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mb-10">
            <PricingToggle value={model} onChange={setModel} tone="dark" />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <PricingPackages
            model={model}
            headingId="home-packages-heading"
            showCustomCallout
          />
        </Reveal>
      </div>
    </section>
  );
}
