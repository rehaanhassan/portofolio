import { Button } from "@/components/ui/Button";
import { PackageFeatures } from "@/components/pricing/PackageFeatures";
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

  const amountLabel = pkg.pricePrefix
    ? pkg.priceLabel.replace(new RegExp(`^${pkg.pricePrefix}\\s*`), "")
    : pkg.priceSuffix
      ? pkg.priceLabel.replace(new RegExp(`${pkg.priceSuffix}$`), "")
      : pkg.priceLabel;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-[1.35rem] p-6 transition-[transform,box-shadow] duration-300 md:p-7",
        "motion-safe:hover:-translate-y-1",
        featured
          ? "bg-navy text-white shadow-[0_30px_80px_rgba(11,29,81,0.28)] ring-2 ring-primary/70 motion-safe:hover:shadow-[0_36px_90px_rgba(11,29,81,0.36)]"
          : "bg-white text-navy ring-1 ring-line motion-safe:hover:shadow-[0_22px_50px_rgba(11,29,81,0.1)] motion-safe:hover:ring-navy/20",
      )}
    >
      {featured ? (
        <p className="absolute top-5 right-5 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-white uppercase">
          Recommended
        </p>
      ) : null}

      <div className={cn(featured && "pr-24")}>
        <p
          className={cn(
            "eyebrow",
            featured ? "text-white/55" : "text-primary",
          )}
        >
          {pkg.name}
        </p>

        <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          {pkg.pricePrefix ? (
            <span
              className={cn(
                "text-sm font-semibold tracking-[-0.01em]",
                featured ? "text-white/65" : "text-muted",
              )}
            >
              {pkg.pricePrefix}
            </span>
          ) : null}
          <p className="font-display text-[clamp(2.4rem,4vw,3.2rem)] leading-none font-extrabold tracking-[-0.05em]">
            {amountLabel}
          </p>
          {pkg.priceSuffix ? (
            <span
              className={cn(
                "text-sm font-semibold tracking-[-0.01em]",
                featured ? "text-white/65" : "text-muted",
              )}
            >
              {pkg.priceSuffix}
            </span>
          ) : null}
        </div>

        <p
          className={cn(
            "mt-4 text-sm font-medium leading-relaxed md:text-[0.95rem]",
            featured ? "text-white/90" : "text-navy",
          )}
        >
          {pkg.format}
        </p>
        <p
          className={cn(
            "mt-2 text-sm leading-relaxed md:text-[0.95rem]",
            featured ? "text-white/65" : "text-muted",
          )}
        >
          {pkg.idealFor}
        </p>
      </div>

      <PackageFeatures
        features={pkg.features}
        featured={featured}
        className="mt-7"
      />

      <Button
        href={href}
        variant={featured ? "light" : "ink"}
        className="mt-8 w-full transition-transform duration-300 motion-safe:group-hover:translate-y-[-1px]"
      >
        {pkg.ctaLabel}
      </Button>
    </article>
  );
}
