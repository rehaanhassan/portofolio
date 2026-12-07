import { Reveal } from "@/components/motion/Reveal";
import { pricingAddOns } from "@/data/pricing";

export function PricingAddOns() {
  return (
    <section
      className="relative overflow-hidden bg-white section-pad"
      aria-labelledby="addons-heading"
    >
      <div className="container-full">
        <Reveal>
          <div className="mb-10 max-w-2xl md:mb-12">
            <p className="eyebrow text-primary">Add-ons</p>
            <h2 id="addons-heading" className="display-md mt-4 text-navy">
              Useful extras when you need them.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Simple additions that extend a package — not a second pricing
              system.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <ul className="divide-y divide-line border-y border-line">
            {pricingAddOns.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 md:py-6"
              >
                <div className="min-w-0">
                  <p className="font-display text-xl font-bold tracking-[-0.04em] text-navy md:text-2xl">
                    {item.name}
                  </p>
                  {item.note ? (
                    <p className="mt-1 text-sm text-muted">{item.note}</p>
                  ) : null}
                </div>
                <p className="shrink-0 text-sm font-semibold tracking-[-0.01em] text-navy md:text-base">
                  {item.priceLabel}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
