"use client";

import { motion, useReducedMotion } from "motion/react";
import { PricingCard } from "@/components/pricing/PricingCard";
import { Button } from "@/components/ui/Button";
import {
  buildEnquiryHref,
  monthlyConfirmationNote,
  monthlyPackages,
  oneOffPackages,
  pricingDisclaimer,
  type PricingModel,
} from "@/data/pricing";
import { easeEditorial } from "@/lib/motion";

type PricingPackagesProps = {
  model: Exclude<PricingModel, "custom">;
  headingId?: string;
  showCustomCallout?: boolean;
};

export function PricingPackages({
  model,
  headingId = "packages-heading",
  showCustomCallout = false,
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
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {model === "monthly"
              ? "These packages are designed for businesses and organisations that require consistent professional photography and social media content."
              : "Clear starting points for events, organisations and individual shoots. Final details are confirmed during enquiry."}
          </p>
        </div>
      </div>

      <motion.div
        key={model}
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.32, ease: easeEditorial }
        }
        id={`pricing-panel-${model}`}
        role="tabpanel"
        aria-labelledby={`pricing-tab-${model}`}
        className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6"
      >
        {packages.map((pkg) => (
          <PricingCard key={pkg.id} pkg={pkg} featured={pkg.recommended} />
        ))}
      </motion.div>

      <div className="mt-8 max-w-3xl space-y-2 md:mt-10">
        {pricingDisclaimer.map((note) => (
          <p
            key={note}
            className="text-sm leading-relaxed text-muted md:text-[0.95rem]"
          >
            {note}
          </p>
        ))}
        {model === "monthly" ? (
          <p className="pt-1 text-sm leading-relaxed text-muted md:text-[0.95rem]">
            {monthlyConfirmationNote}
          </p>
        ) : null}
      </div>

      {showCustomCallout ? (
        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between md:mt-12">
          <div className="max-w-xl">
            <p className="font-display text-xl font-bold tracking-[-0.03em] text-navy md:text-2xl">
              Not every project fits a package.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
              Whether you need bespoke event coverage, promotional videos or a
              tailored content strategy, we&apos;ll create a package around your
              requirements.
            </p>
          </div>
          <Button
            href={buildEnquiryHref({ packageId: "custom", model: "custom" })}
            variant="ink"
            className="shrink-0"
          >
            Get a custom quote
          </Button>
        </div>
      ) : null}
    </div>
  );
}
