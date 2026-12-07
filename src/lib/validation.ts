import { z } from "zod";

export const serviceOptions = [
  "Photography",
  "Videography",
  "Video editing",
  "Social media content",
  "Multiple services",
  "Not sure yet",
] as const;

export const pricingModelOptions = [
  "one-off",
  "monthly",
  "custom",
  "",
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(200, "Email is too long."),
  organisation: z.string().trim().max(120, "Organisation name is too long."),
  service: z.enum(serviceOptions, {
    message: "Please select a service.",
  }),
  packageId: z.string().trim().max(40, "Package selection is invalid."),
  packageName: z.string().trim().max(80, "Package name is too long."),
  pricingModel: z.enum(["one-off", "monthly", "custom", ""]),
  packagePrice: z.string().trim().max(40, "Package price is too long."),
  projectDate: z
    .string()
    .trim()
    .min(1, "Please share an event or project date.")
    .max(80, "Date is too long."),
  location: z
    .string()
    .trim()
    .min(2, "Please share a location.")
    .max(120, "Location is too long."),
  details: z
    .string()
    .trim()
    .min(20, "Please share a little more about the project.")
    .max(4000, "Message is too long."),
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
