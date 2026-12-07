"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PricingCard } from "@/components/pricing/PricingCard";
import {
  coverageNote,
  monthlyPackages,
  oneOffPackages,
  type PricingModel,
} from "@/data/pricing";
import { easeEditorial } from "@/lib/motion";

type PricingPackagesProps = {
  model: Exclude<PricingModel, "custom">;
  headingId?: string;
};

export function PricingPackages({
  model,
  headingId = "packages-heading",
}: PricingPackagesProps) {
  const reduceMotion = useReducedMotion();
  const packages = model === "one-off" ? oneOffPackages : monthlyPackages;

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow text-primary">
            {model === "one-off" ? "One-off projects" : "Monthly content"}
          </p>
          <h2 id={headingId} className="display-md mt-4 text-navy">
            {model === "one-off"
              ? "Packages for singular moments."
              : "Consistent content. Lasting impact."}
          </h2>
          {model === "monthly" ? (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Regular professional photography and video content that keeps your
              business visible, relevant and engaging.
            </p>
          ) : (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Clear starting points for events, organisations and individual
              shoots — final details confirmed during enquiry.
            </p>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={model}
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.4, ease: easeEditorial }
          }
          role="tabpanel"
          aria-labelledby={`pricing-tab-${model}`}
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6"
        >
          {packages.map((pkg) => (
            <PricingCard key={pkg.id} pkg={pkg} featured={pkg.recommended} />
          ))}
        </motion.div>
      </AnimatePresence>

      {model === "one-off" ? (
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted md:mt-10 md:text-base">
          {coverageNote}
        </p>
      ) : (
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted md:mt-10 md:text-base">
          Monthly plans are confirmed manually after enquiry. There is no
          instant checkout or automatic subscription.
        </p>
      )}
    </div>
  );
}
