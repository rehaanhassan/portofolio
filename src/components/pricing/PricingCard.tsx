import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  buildEnquiryHref,
  type PricingPackage,
} from "@/data/pricing";
import { cn } from "@/lib/utils";

type PricingCardProps = {
  pkg: PricingPackage;
  featured?: boolean;
};

export function PricingCard({ pkg, featured }: PricingCardProps) {
  const href = buildEnquiryHref({
    packageId: pkg.id,
    model: pkg.model,
  });

  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-[1.35rem] p-6 md:p-7",
        featured
          ? "bg-navy text-white shadow-[0_30px_80px_rgba(11,29,81,0.28)] ring-1 ring-navy"
          : "bg-white text-navy ring-1 ring-line",
      )}
    >
      {featured ? (
        <p className="absolute top-5 right-5 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-white uppercase">
          Recommended
        </p>
      ) : null}

      <div className="pr-24">
        <p
          className={cn(
            "eyebrow",
            featured ? "text-white/55" : "text-primary",
          )}
        >
          {pkg.name}
        </p>
        <p className="font-display mt-4 text-[clamp(2.4rem,4vw,3.2rem)] leading-none font-extrabold tracking-[-0.05em]">
          {pkg.priceLabel}
        </p>
        <p
          className={cn(
            "mt-4 text-sm leading-relaxed md:text-[0.95rem]",
            featured ? "text-white/70" : "text-muted",
          )}
        >
          {pkg.idealFor}
        </p>
      </div>

      <ul className="mt-7 flex-1 space-y-3">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm md:text-[0.95rem]">
            <span
              className={cn(
                "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                featured ? "bg-white/12 text-white" : "bg-soft text-primary",
              )}
            >
              <Check size={13} strokeWidth={2.5} aria-hidden />
            </span>
            <span className={featured ? "text-white/85" : "text-navy/80"}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Button
        href={href}
        variant={featured ? "light" : "ink"}
        className="mt-8 w-full"
      >
        {pkg.ctaLabel}
      </Button>
    </article>
  );
}
