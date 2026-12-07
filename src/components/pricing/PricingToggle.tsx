"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { pricingModels, type PricingModel } from "@/data/pricing";
import { cn } from "@/lib/utils";

type PricingToggleProps = {
  value: Exclude<PricingModel, "custom">;
  onChange: (value: Exclude<PricingModel, "custom">) => void;
  tone?: "light" | "dark";
};

export function PricingToggle({
  value,
  onChange,
  tone = "light",
}: PricingToggleProps) {
  const reduceMotion = useReducedMotion();
  const isLight = tone === "light";
  const listRef = useRef<HTMLDivElement>(null);

  const focusTab = (index: number) => {
    const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>(
      '[role="tab"]',
    );
    buttons?.[index]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = pricingModels.findIndex((model) => model.id === value);
    if (currentIndex < 0) return;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % pricingModels.length;
      onChange(pricingModels[nextIndex].id);
      focusTab(nextIndex);
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex =
        (currentIndex - 1 + pricingModels.length) % pricingModels.length;
      onChange(pricingModels[nextIndex].id);
      focusTab(nextIndex);
    }

    if (event.key === "Home") {
      event.preventDefault();
      onChange(pricingModels[0].id);
      focusTab(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      const last = pricingModels.length - 1;
      onChange(pricingModels[last].id);
      focusTab(last);
    }
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Pricing model"
      onKeyDown={onKeyDown}
      className={cn(
        "relative inline-flex rounded-full p-1",
        isLight ? "bg-white/15 ring-1 ring-white/25" : "bg-soft ring-1 ring-line",
      )}
    >
      {pricingModels.map((model) => {
        const selected = value === model.id;
        return (
          <button
            key={model.id}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`pricing-panel-${model.id}`}
            id={`pricing-tab-${model.id}`}
            tabIndex={selected ? 0 : -1}
            className={cn(
              "focus-ring relative z-10 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5",
              selected
                ? isLight
                  ? "text-navy"
                  : "text-white"
                : isLight
                  ? "text-white/70 hover:text-white"
                  : "text-navy/55 hover:text-navy",
            )}
            onClick={() => onChange(model.id)}
          >
            {selected ? (
              <motion.span
                layoutId={`pricing-toggle-pill-${tone}`}
                className={cn(
                  "absolute inset-0 -z-10 rounded-full",
                  isLight ? "bg-white" : "bg-navy",
                )}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 32 }
                }
              />
            ) : null}
            {model.label}
          </button>
        );
      })}
    </div>
  );
}
