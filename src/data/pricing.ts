export type PricingModel = "one-off" | "monthly" | "custom";

export type PricingPackageId =
  | "essential"
  | "professional"
  | "premium"
  | "starter"
  | "growth"
  | "premium-monthly"
  | "custom";

export type PricingPackage = {
  id: PricingPackageId;
  model: Exclude<PricingModel, "custom">;
  name: string;
  priceLabel: string;
  priceValue: number;
  pricePrefix?: string;
  priceSuffix?: string;
  format: string;
  idealFor: string;
  features: string[];
  ctaLabel: string;
  recommended?: boolean;
  serviceHint: string;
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
    priceLabel: "From £150",
    priceValue: 150,
    pricePrefix: "From",
    priceSuffix: "",
    format: "Photography only.",
    idealFor:
      "Ideal for smaller events, professional headshots and individual shoots.",
    features: [
      "Up to 2 hours of coverage",
      "30-40 professionally edited photographs",
      "Private online gallery",
      "High-resolution digital delivery",
    ],
    ctaLabel: "Enquire now",
    serviceHint: "Photography",
  },
  {
    id: "professional",
    model: "one-off",
    name: "Professional",
    priceLabel: "From £350",
    priceValue: 350,
    pricePrefix: "From",
    priceSuffix: "",
    format: "Photography and videography.",
    idealFor:
      "Ideal for networking events, workshops, business events and community gatherings.",
    features: [
      "Up to 4 hours of coverage",
      "60-80 professionally edited photographs",
      "One 60-second highlight film",
      "Private online gallery",
      "High-resolution digital delivery",
    ],
    ctaLabel: "Enquire now",
    recommended: true,
    serviceHint: "Multiple services",
  },
  {
    id: "premium",
    model: "one-off",
    name: "Premium",
    priceLabel: "From £600",
    priceValue: 600,
    pricePrefix: "From",
    priceSuffix: "",
    format: "Full-day photography and videography coverage.",
    idealFor:
      "Ideal for conferences, corporate events and larger gatherings.",
    features: [
      "Up to 8 hours of coverage",
      "120+ professionally edited photographs",
      "Two 60-second highlight reels",
      "Private online gallery",
      "High-resolution digital delivery",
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
    priceLabel: "£300/month",
    priceValue: 300,
    pricePrefix: "",
    priceSuffix: "/month",
    format: "Consistent monthly photography and social content.",
    idealFor: "A reliable monthly presence for growing brands and organisations.",
    features: [
      "One shoot per month",
      "2 total shooting hours",
      "20 professionally edited photographs",
      "Two edited social media reels",
      "Digital content delivery",
    ],
    ctaLabel: "Discuss your plan",
    serviceHint: "Social media content",
  },
  {
    id: "growth",
    model: "monthly",
    name: "Growth",
    priceLabel: "£500/month",
    priceValue: 500,
    pricePrefix: "",
    priceSuffix: "/month",
    format: "Regular shoots with planning support.",
    idealFor:
      "Businesses that need a steady cadence of professional photography and short-form video.",
    features: [
      "Two shoots per month",
      "4 total shooting hours",
      "40 professionally edited photographs",
      "Four edited social media reels",
      "Content planning",
      "Digital content delivery",
    ],
    ctaLabel: "Discuss your plan",
    recommended: true,
    serviceHint: "Social media content",
  },
  {
    id: "premium-monthly",
    model: "monthly",
    name: "Premium",
    priceLabel: "£850/month",
    priceValue: 850,
    pricePrefix: "",
    priceSuffix: "/month",
    format: "Higher-volume coverage for ambitious content calendars.",
    idealFor:
      "Organisations that need frequent shoots and a fuller set of social-ready deliverables.",
    features: [
      "Four shoots per month",
      "8 total shooting hours",
      "80 professionally edited photographs",
      "Eight edited social media reels",
      "Content planning",
      "Digital content delivery",
    ],
    ctaLabel: "Discuss your plan",
    serviceHint: "Social media content",
  },
];

export const allPackages: PricingPackage[] = [
  ...oneOffPackages,
  ...monthlyPackages,
];

export const pricingFaqs: PricingFaq[] = [
  {
    id: "booking",
    question: "How do I book a shoot?",
    answer:
      "Start with an enquiry through the contact form and include your preferred package, date and location. I will confirm availability and the next steps personally. Submitting an enquiry does not confirm a booking.",
  },
  {
    id: "included",
    question: "What is included in the price?",
    answer:
      "Each package lists the coverage time, deliverables and delivery method included. Final pricing depends on location, project requirements and any additional services discussed during enquiry.",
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
      "Yes. Combined packages involve alternating between photography and videography. If you need simultaneous dedicated coverage in both formats, ask for a bespoke quote.",
  },
  {
    id: "delivery",
    question: "How long does editing and delivery take?",
    answer:
      "Turnaround depends on the package scope, shoot complexity and current schedule. Delivery arrangements are confirmed during the booking process so expectations stay clear before anything is booked.",
  },
  {
    id: "travel",
    question: "Do you travel outside the local area?",
    answer:
      "Travel outside the local area is available by arrangement and quoted as part of your enquiry. Include the location and I will confirm what is possible.",
  },
  {
    id: "monthly",
    question: "How do monthly content packages work?",
    answer:
      "Monthly plans are agreed individually around shoot frequency, deliverables and scheduling. Details such as start dates and ongoing arrangements are confirmed during the enquiry process. There is no instant checkout or automatic subscription.",
  },
  {
    id: "extras",
    question: "Can I request additional photographs or videos?",
    answer:
      "Yes. Additional edited photographs, reels or longer films can be discussed where needed. Any extras are confirmed as part of your enquiry so everything stays transparent.",
  },
];

export const pricingDisclaimer = [
  "Final pricing depends on location, project requirements and additional services.",
  "Photography and videography packages involve alternating between both formats.",
  "Simultaneous dedicated photography and videography coverage requires a bespoke quote.",
  "Delivery arrangements are confirmed during the booking process.",
] as const;

export const monthlyConfirmationNote =
  "Monthly plans are confirmed manually after enquiry. There is no instant checkout or automatic subscription.";

export function getPackageById(id: string | null | undefined) {
  if (!id || id === "custom") return undefined;
  // Legacy monthly "pro" id from earlier pricing
  const resolvedId = id === "pro" ? "premium-monthly" : id;
  return allPackages.find((item) => item.id === resolvedId);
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
    pricingModel:
      pkg.model === "monthly" ? "Monthly content" : "One-off project",
    priceLabel: pkg.priceLabel,
    service: pkg.serviceHint,
  };
}
