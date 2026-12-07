export type PricingModel = "one-off" | "monthly" | "custom";

export type PricingPackageId =
  | "essential"
  | "professional"
  | "premium"
  | "starter"
  | "growth"
  | "pro"
  | "custom";

export type PricingPackage = {
  id: PricingPackageId;
  model: Exclude<PricingModel, "custom">;
  name: string;
  priceLabel: string;
  priceValue: number;
  pricePrefix?: string;
  priceSuffix?: string;
  idealFor: string;
  features: string[];
  ctaLabel: string;
  recommended?: boolean;
  serviceHint: string;
};

export type PricingAddOn = {
  id: string;
  name: string;
  priceLabel: string;
  note?: string;
};

export type PricingFaq = {
  id: string;
  question: string;
  answer: string;
};

export const pricingModels = [
  {
    id: "one-off" as const,
    label: "One-off projects",
  },
  {
    id: "monthly" as const,
    label: "Monthly content",
  },
] as const;

export const oneOffPackages: PricingPackage[] = [
  {
    id: "essential",
    model: "one-off",
    name: "Essential",
    priceLabel: "From £70",
    priceValue: 70,
    pricePrefix: "From",
    priceSuffix: "",
    idealFor: "Ideal for smaller events and individual shoots.",
    features: [
      "Up to 2 hours of coverage",
      "Professional photography",
      "20+ edited photographs",
      "High-resolution digital delivery",
      "Private online delivery",
    ],
    ctaLabel: "Enquire now",
    serviceHint: "Photography",
  },
  {
    id: "professional",
    model: "one-off",
    name: "Professional",
    priceLabel: "From £150",
    priceValue: 150,
    pricePrefix: "From",
    priceSuffix: "",
    idealFor: "Ideal for events, organisations and businesses.",
    features: [
      "Up to 4 hours of coverage",
      "Photography and videography",
      "40+ edited photographs",
      "One edited short-form highlight video",
      "High-resolution digital delivery",
      "Private online delivery",
    ],
    ctaLabel: "Enquire now",
    recommended: true,
    serviceHint: "Multiple services",
  },
  {
    id: "premium",
    model: "one-off",
    name: "Premium",
    priceLabel: "From £300",
    priceValue: 300,
    pricePrefix: "From",
    priceSuffix: "",
    idealFor: "Ideal for larger events and comprehensive content coverage.",
    features: [
      "Up to 8 hours of coverage",
      "Photography and videography",
      "80+ edited photographs",
      "Two edited short-form highlight videos",
      "High-resolution digital delivery",
      "Private online delivery",
    ],
    ctaLabel: "Enquire now",
    serviceHint: "Multiple services",
  },
];

export const monthlyPackages: PricingPackage[] = [
  {
    id: "starter",
    model: "monthly",
    name: "Starter",
    priceLabel: "£200/month",
    priceValue: 200,
    pricePrefix: "",
    priceSuffix: "/month",
    idealFor: "A steady monthly presence without overcommitting.",
    features: [
      "One monthly shoot",
      "Up to 2 hours of filming and photography",
      "20 edited photographs",
      "Two edited social media reels",
      "Monthly digital delivery",
    ],
    ctaLabel: "Discuss your plan",
    serviceHint: "Social media content",
  },
  {
    id: "growth",
    model: "monthly",
    name: "Growth",
    priceLabel: "£350/month",
    priceValue: 350,
    pricePrefix: "",
    priceSuffix: "/month",
    idealFor: "Regular content with room to plan and grow.",
    features: [
      "Two monthly shoots",
      "Up to 4 total shooting hours",
      "40 edited photographs",
      "Four edited social media reels",
      "Content planning",
      "Monthly digital delivery",
    ],
    ctaLabel: "Discuss your plan",
    recommended: true,
    serviceHint: "Social media content",
  },
  {
    id: "pro",
    model: "monthly",
    name: "Pro",
    priceLabel: "£550/month",
    priceValue: 550,
    pricePrefix: "",
    priceSuffix: "/month",
    idealFor: "Higher volume coverage for ambitious content calendars.",
    features: [
      "Four monthly shoots",
      "Up to 8 total shooting hours",
      "80 edited photographs",
      "Eight edited social media reels",
      "Content planning",
      "Priority scheduling, subject to availability",
      "Monthly digital delivery",
    ],
    ctaLabel: "Discuss your plan",
    serviceHint: "Social media content",
  },
];

export const allPackages: PricingPackage[] = [
  ...oneOffPackages,
  ...monthlyPackages,
];

export const pricingAddOns: PricingAddOn[] = [
  {
    id: "extra-hour",
    name: "Additional shooting hour",
    priceLabel: "£35",
  },
  {
    id: "extra-reel",
    name: "Additional edited reel",
    priceLabel: "£40",
  },
  {
    id: "priority-delivery",
    name: "48-hour priority delivery",
    priceLabel: "£30",
    note: "Subject to availability",
  },
  {
    id: "promo-video",
    name: "Longer promotional video",
    priceLabel: "From £100",
  },
  {
    id: "travel",
    name: "Travel outside the local area",
    priceLabel: "Custom quote",
  },
  {
    id: "bespoke",
    name: "Bespoke photography and videography projects",
    priceLabel: "Custom quote",
  },
];

export const pricingFaqs: PricingFaq[] = [
  {
    id: "booking",
    question: "How do I book a shoot?",
    answer:
      "Start with an enquiry through the contact form and include your preferred package, date and location. I’ll confirm availability and the next steps personally — submitting an enquiry does not confirm a booking.",
  },
  {
    id: "included",
    question: "What is included in the price?",
    answer:
      "Each package lists the coverage time, deliverables and delivery method included. Any extras such as additional hours, reels or travel can be discussed as add-ons during the enquiry process.",
  },
  {
    id: "customise",
    question: "Can I customise a package?",
    answer:
      "Yes. Packages are a clear starting point, not a fixed menu. Share what you need and we can shape a package around your event, brand or content goals.",
  },
  {
    id: "together",
    question: "Do you offer photography and videography together?",
    answer:
      "Yes. Combined packages are covered by one creative professional alternating between photography and videography. If you need simultaneous full coverage in both formats, ask for a custom quote.",
  },
  {
    id: "delivery",
    question: "How long does editing and delivery take?",
    answer:
      "Turnaround depends on the package scope, shoot complexity and current schedule. Delivery timing is confirmed during the enquiry process so expectations stay clear before anything is booked.",
  },
  {
    id: "travel",
    question: "Do you travel outside the local area?",
    answer:
      "Travel outside the local area is available by arrangement and quoted separately. Include the location in your enquiry and I’ll confirm what’s possible.",
  },
  {
    id: "monthly",
    question: "How do monthly content packages work?",
    answer:
      "Monthly plans are agreed individually around shoot frequency, deliverables and scheduling. Details such as start dates and ongoing arrangements are confirmed during the enquiry process — there is no instant checkout.",
  },
  {
    id: "extras",
    question: "Can I purchase additional photographs or videos?",
    answer:
      "Yes. Additional edited photographs, reels and longer films can be added where needed. Pricing for extras is confirmed as part of your enquiry so everything stays transparent.",
  },
];

export const coverageNote =
  "Combined photography and videography coverage is provided by one creative professional alternating between both formats. Simultaneous full coverage in both formats requires a custom quote.";

export function getPackageById(id: string | null | undefined) {
  if (!id) return undefined;
  if (id === "custom") return undefined;
  return allPackages.find((item) => item.id === id);
}

export function buildEnquiryHref(options: {
  packageId?: PricingPackageId | string;
  model?: PricingModel | string;
}) {
  const params = new URLSearchParams();
  if (options.packageId) params.set("package", options.packageId);
  if (options.model) params.set("model", options.model);
  const query = params.toString();
  // Query must come before the hash so useSearchParams can read the selection.
  return query ? `/?${query}#contact` : "/#contact";
}

export function formatPackageSummary(pkg: PricingPackage) {
  return {
    packageName: pkg.name,
    pricingModel: pkg.model === "monthly" ? "Monthly content" : "One-off project",
    priceLabel: pkg.priceLabel,
    service: pkg.serviceHint,
  };
}
