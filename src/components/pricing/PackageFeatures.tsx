import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type PackageFeaturesProps = {
  features: string[];
  featured?: boolean;
  className?: string;
};

export function PackageFeatures({
  features,
  featured = false,
  className,
}: PackageFeaturesProps) {
  return (
    <ul className={cn("flex-1 space-y-3", className)}>
      {features.map((feature) => (
        <li
          key={feature}
          className="flex items-start gap-3 text-sm md:text-[0.95rem]"
        >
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
  );
}
