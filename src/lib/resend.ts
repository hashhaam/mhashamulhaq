import "server-only";
import { Resend } from "resend";
import { industryLabel, normalizeIndustry, type ContactFormValues } from "@/lib/contact";

function getResendConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    throw new Error("Resend contact environment variables are not configured.");
  }

  return {
    client: new Resend(apiKey),
    from,
    to,
  };
}

function singleLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function sendContactEmail(values: ContactFormValues, submissionId: string) {
  const { client, from, to } = getResendConfig();
  const { industry, industryOther } = normalizeIndustry(values);
  const industryText = industry ? [industryLabel(values.industry), industryOther].filter(Boolean).join(" — ") : "Not provided";
  const context = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Company: ${values.company || "Not provided"}`,
    `Budget: ${values.budget || "Not provided"}`,
    `Industry: ${singleLine(industryText)}`,
    "",
    values.message,
  ].join("\n");

  const { data, error } = await client.emails.send({
    from,
    to,
    replyTo: values.email,
    subject: `Portfolio enquiry — ${singleLine(values.name)}`,
    text: context,
  }, { idempotencyKey: `portfolio-contact/${submissionId}` });

  if (error || !data?.id) {
    throw new Error(`Resend did not accept the contact notification (${error?.name ?? "missing email ID"}).`);
  }

  return data.id;
}
