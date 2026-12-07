"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { pricingFaqs } from "@/data/pricing";
import { cn } from "@/lib/utils";

export function PricingFAQ() {
  const [openId, setOpenId] = useState<string | null>(pricingFaqs[0]?.id ?? null);
  const reduceMotion = useReducedMotion();
  const baseId = useId();

  return (
    <section
      className="relative overflow-hidden bg-soft section-pad"
      aria-labelledby="faq-heading"
    >
      <div className="container-full">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="max-w-md">
              <p className="eyebrow text-primary">FAQ</p>
              <h2 id="faq-heading" className="display-md mt-4 text-navy">
                Questions before you enquire.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
                Clear answers to help you choose a starting point. Final details
                are always confirmed during the enquiry process.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="divide-y divide-line border-y border-line">
              {pricingFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                const panelId = `${baseId}-${faq.id}-panel`;
                const buttonId = `${baseId}-${faq.id}-button`;

                return (
                  <div key={faq.id}>
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="focus-ring flex w-full items-start justify-between gap-4 py-5 text-left md:py-6"
                        onClick={() =>
                          setOpenId((current) =>
                            current === faq.id ? null : faq.id,
                          )
                        }
                      >
                        <span className="font-display text-lg font-bold tracking-[-0.03em] text-navy md:text-xl">
                          {faq.question}
                        </span>
                        <span
                          className={cn(
                            "mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-navy/15 text-navy transition-transform duration-300",
                            isOpen && "rotate-45 bg-navy text-white",
                          )}
                        >
                          <Plus size={16} aria-hidden />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={
                            reduceMotion
                              ? false
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            reduceMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                          }
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-5 text-sm leading-relaxed text-muted md:pb-6 md:text-base">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
