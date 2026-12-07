"use client";

import { Suspense, useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import {
  formatPackageSummary,
  getPackageById,
  type PricingModel,
} from "@/data/pricing";
import {
  contactFormSchema,
  serviceOptions,
  type ContactFormValues,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

type PackageSelection = Pick<
  ContactFormValues,
  "packageId" | "packageName" | "pricingModel" | "packagePrice" | "service"
>;

const baseValues = {
  name: "",
  email: "",
  organisation: "",
  projectDate: "",
  location: "",
  details: "",
  website: "",
};

function selectionFromParams(
  packageId: string | null,
  modelParam: string | null,
): PackageSelection {
  if (packageId === "custom" || modelParam === "custom") {
    return {
      packageId: "custom",
      packageName: "Custom project",
      pricingModel: "custom",
      packagePrice: "Custom quote",
      service: "Multiple services",
    };
  }

  const selected = getPackageById(packageId);
  if (!selected) {
    return {
      packageId: "",
      packageName: "",
      pricingModel: "",
      packagePrice: "",
      service: "Photography",
    };
  }

  const summary = formatPackageSummary(selected);
  return {
    packageId: selected.id,
    packageName: summary.packageName,
    pricingModel: selected.model,
    packagePrice: summary.priceLabel,
    service: selected.serviceHint as ContactFormValues["service"],
  };
}

export function Contact() {
  return (
    <Suspense fallback={<ContactFallback />}>
      <ContactForm />
    </Suspense>
  );
}

function ContactFallback() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white section-pad"
      aria-labelledby="contact-heading"
    >
      <div className="container-full">
        <div className="max-w-xl">
          <p className="eyebrow text-primary">Contact</p>
          <h2 id="contact-heading" className="display-lg mt-5 text-navy">
            Have something worth capturing?
          </h2>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const searchParams = useSearchParams();
  const selection = useMemo(
    () =>
      selectionFromParams(
        searchParams.get("package"),
        searchParams.get("model") as PricingModel | null,
      ),
    [searchParams],
  );

  const [values, setValues] = useState({
    ...baseValues,
    service: selection.service,
  });
  const [serviceTouched, setServiceTouched] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [serverMessage, setServerMessage] = useState("");

  const formValues: ContactFormValues = {
    ...values,
    ...selection,
    service: serviceTouched ? values.service : selection.service,
  };

  const selectedSummary = useMemo(() => {
    if (!selection.packageName && !selection.packagePrice) return null;
    const modelLabel =
      selection.pricingModel === "monthly"
        ? "Monthly content"
        : selection.pricingModel === "custom"
          ? "Custom project"
          : selection.pricingModel === "one-off"
            ? "One-off project"
            : null;

    return {
      packageName: selection.packageName || "Selected package",
      priceLabel: selection.packagePrice || "To be confirmed",
      modelLabel,
      service: formValues.service,
    };
  }, [selection, formValues.service]);

  const onChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    if (name === "service") setServiceTouched(true);
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerMessage("");

    const parsed = contactFormSchema.safeParse(formValues);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          typeof key === "string" &&
          !nextErrors[key as keyof ContactFormValues]
        ) {
          nextErrors[key as keyof ContactFormValues] = issue.message;
        }
      }
      setErrors(nextErrors);
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        setStatus("error");
        setServerMessage(
          data.message ?? "Something went wrong. Please try again shortly.",
        );
        return;
      }

      setStatus("success");
      setValues({ ...baseValues, service: "Photography" });
      setServiceTouched(false);
      setErrors({});
      setServerMessage(
        data.message ?? "Thanks, your enquiry is on its way.",
      );
    } catch {
      setStatus("error");
      setServerMessage("Unable to send right now. Please email directly.");
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white section-pad"
      aria-labelledby="contact-heading"
    >
      <div className="container-full">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-24">
          <Reveal>
            <div className="relative max-w-xl">
              <p className="eyebrow text-primary">Contact</p>
              <h2 id="contact-heading" className="display-lg mt-5 text-navy">
                Have something worth capturing?
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted md:text-lg">
                Tell me about the date, the place and the feeling you want to
                hold onto. I&apos;ll respond with availability and next steps.
                Submitting this form does not confirm a booking.
              </p>

              {selectedSummary ? (
                <div className="mt-8 rounded-[1.15rem] bg-soft p-5 ring-1 ring-line md:p-6">
                  <p className="eyebrow text-primary">Selected package</p>
                  <p className="font-display mt-3 text-2xl font-bold tracking-[-0.04em] text-navy">
                    {selectedSummary.packageName}
                  </p>
                  <dl className="mt-4 space-y-2 text-sm text-muted">
                    {selectedSummary.modelLabel ? (
                      <div className="flex justify-between gap-4">
                        <dt>Pricing model</dt>
                        <dd className="font-medium text-navy">
                          {selectedSummary.modelLabel}
                        </dd>
                      </div>
                    ) : null}
                    <div className="flex justify-between gap-4">
                      <dt>Estimated price</dt>
                      <dd className="font-medium text-navy">
                        {selectedSummary.priceLabel}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Service type</dt>
                      <dd className="font-medium text-navy">
                        {selectedSummary.service}
                      </dd>
                    </div>
                  </dl>
                </div>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            {status === "success" ? (
              <div
                className="flex flex-col items-start gap-4 border-t border-line pt-8"
                role="status"
              >
                <CheckCircle2 className="h-9 w-9 text-primary" />
                <h3 className="font-display text-2xl font-bold tracking-[-0.04em] text-navy">
                  Enquiry received
                </h3>
                <p className="text-muted">{serverMessage}</p>
                <p className="text-sm text-muted">
                  This is an enquiry only. Booking details are confirmed once we
                  agree availability and scope.
                </p>
                <Button type="button" variant="ink" onClick={() => setStatus("idle")}>
                  Send another enquiry
                </Button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="relative space-y-6 border-t border-line pt-8"
                noValidate
              >
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website ?? ""}
                  onChange={onChange}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-6 sm:grid-cols-2">
                  <Field
                    label="Full name"
                    name="name"
                    value={values.name}
                    onChange={onChange}
                    error={errors.name}
                    autoComplete="name"
                    required
                  />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={onChange}
                    error={errors.email}
                    autoComplete="email"
                    required
                  />
                </div>

                <Field
                  label="Business or organisation"
                  name="organisation"
                  value={values.organisation}
                  onChange={onChange}
                  error={errors.organisation}
                  autoComplete="organization"
                  placeholder="Optional"
                />

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="service"
                      className="mb-2 block text-xs font-semibold tracking-[0.08em] text-navy/70 uppercase"
                    >
                      Service type
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formValues.service}
                      onChange={onChange}
                      className={fieldClass(Boolean(errors.service))}
                      required
                    >
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service ? (
                      <p className="mt-1.5 text-sm text-red-600">
                        {errors.service}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="packageName"
                      className="mb-2 block text-xs font-semibold tracking-[0.08em] text-navy/70 uppercase"
                    >
                      Selected package
                    </label>
                    <input
                      id="packageName"
                      name="packageNameVisible"
                      value={
                        selection.packageName
                          ? `${selection.packageName}${selection.packagePrice ? ` · ${selection.packagePrice}` : ""}`
                          : "No package selected yet"
                      }
                      readOnly
                      className={cn(fieldClass(false), "text-navy/70")}
                    />
                    <p className="mt-1.5 text-xs text-muted">
                      Choose a package on the{" "}
                      <a href="/pricing" className="underline underline-offset-2">
                        pricing page
                      </a>{" "}
                      to prefill this.
                    </p>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <Field
                    label="Project date"
                    name="projectDate"
                    value={values.projectDate}
                    onChange={onChange}
                    error={errors.projectDate}
                    placeholder="e.g. 14 June 2026"
                    required
                  />
                  <Field
                    label="Location"
                    name="location"
                    value={values.location}
                    onChange={onChange}
                    error={errors.location}
                    placeholder="e.g. Manchester"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="details"
                    className="mb-2 block text-xs font-semibold tracking-[0.08em] text-navy/70 uppercase"
                  >
                    Project requirements
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    value={values.details}
                    onChange={onChange}
                    className={cn(fieldClass(Boolean(errors.details)), "resize-y")}
                    placeholder="What are you hoping to capture?"
                    required
                  />
                  {errors.details ? (
                    <p className="mt-1.5 text-sm text-red-600">{errors.details}</p>
                  ) : null}
                </div>

                {status === "error" && serverMessage ? (
                  <p className="text-sm text-red-600" role="alert">
                    {serverMessage}
                  </p>
                ) : null}

                <div className="space-y-3">
                  <Button
                    type="submit"
                    variant="ink"
                    disabled={status === "loading"}
                    className="min-w-[10rem]"
                  >
                    {status === "loading" ? (
                      <>
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      "Send enquiry"
                    )}
                  </Button>
                  <p className="text-xs text-muted">
                    This sends an enquiry only. It does not confirm a booking,
                    deposit or schedule.
                  </p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function fieldClass(hasError: boolean) {
  return cn(
    "focus-ring w-full border-0 border-b bg-transparent px-0 py-3 text-navy outline-none transition-colors",
    hasError
      ? "border-red-400"
      : "border-navy/20 hover:border-navy/40 focus:border-primary",
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-xs font-semibold tracking-[0.08em] text-navy/70 uppercase"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required={required}
        className={fieldClass(Boolean(error))}
      />
      {error ? <p className="mt-1.5 text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
