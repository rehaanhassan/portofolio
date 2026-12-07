import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validation";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";

function modelLabel(model?: string | null) {
  if (model === "monthly") return "Monthly content";
  if (model === "one-off") return "One-off project";
  if (model === "custom") return "Custom project";
  return "Not specified";
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Please check the form and try again.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  // Honeypot filled → pretend success
  if (parsed.data.website) {
    return NextResponse.json({
      message: "Thanks — your enquiry is on its way.",
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  const packageLine = parsed.data.packageName
    ? `${parsed.data.packageName}${parsed.data.packagePrice ? ` (${parsed.data.packagePrice})` : ""}`
    : "Not specified";

  if (!apiKey) {
    console.info("[contact] Enquiry received (Resend not configured)", {
      name: parsed.data.name,
      email: parsed.data.email,
      organisation: parsed.data.organisation,
      service: parsed.data.service,
      packageId: parsed.data.packageId,
      packageName: parsed.data.packageName,
      pricingModel: parsed.data.pricingModel,
      packagePrice: parsed.data.packagePrice,
      projectDate: parsed.data.projectDate,
      location: parsed.data.location,
    });

    return NextResponse.json({
      message:
        "Thanks — your enquiry was validated. Connect RESEND_API_KEY to deliver emails in production.",
    });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: parsed.data.email,
      subject: `New enquiry · ${parsed.data.packageName || parsed.data.service} · ${parsed.data.name}`,
      text: [
        `Name: ${parsed.data.name}`,
        `Email: ${parsed.data.email}`,
        `Organisation: ${parsed.data.organisation || "Not provided"}`,
        `Service type: ${parsed.data.service}`,
        `Selected package: ${packageLine}`,
        `Pricing model: ${modelLabel(parsed.data.pricingModel)}`,
        `Estimated package price: ${parsed.data.packagePrice || "Not specified"}`,
        `Project date: ${parsed.data.projectDate}`,
        `Location: ${parsed.data.location}`,
        "",
        "Project requirements:",
        parsed.data.details,
        "",
        "Note: This is an enquiry only and does not confirm a booking.",
      ].join("\n"),
    });

    if (error) {
      console.error("[contact] Resend error", error);
      return NextResponse.json(
        { message: "Unable to send your enquiry right now." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      message: "Thanks — your enquiry is on its way. I’ll be in touch soon.",
    });
  } catch (error) {
    console.error("[contact] Unexpected error", error);
    return NextResponse.json(
      { message: "Unable to send your enquiry right now." },
      { status: 500 },
    );
  }
}
