"use server";

import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import {
  contactActionCopy,
  contactSchema,
  contactSubmissionId,
  type ContactActionState,
  type ContactField,
  type ContactFormValues,
} from "@/lib/contact";
import { sendContactEmail } from "@/lib/resend";
import { site } from "@/lib/site";
import { recordContactNotification, saveContactLead } from "@/lib/supabase";

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const rateLimitStore = new Map<string, RateLimitEntry>();
const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitMax = 3;

async function getClientAddress() {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for");

  return forwarded?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown";
}

async function passesRateLimit() {
  const now = Date.now();
  const key = await getClientAddress();
  const current = rateLimitStore.get(key);

  if (rateLimitStore.size > 1_000) {
    for (const [address, entry] of rateLimitStore) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(address);
      }
    }
  }

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + rateLimitWindowMs });
    return true;
  }

  if (current.count >= rateLimitMax) {
    return false;
  }

  current.count += 1;
  return true;
}

function fieldErrors(
  errors: Record<string, string[] | undefined>,
): Partial<Record<ContactField, string[]>> {
  return errors as Partial<Record<ContactField, string[]>>;
}

export async function submitContact(values: ContactFormValues, retryKey?: string): Promise<ContactActionState> {
  // Forms rendered before the industry fields existed omit them; treat that as "not specified".
  const parsed = contactSchema.safeParse({ industry: "", industryOther: "", ...(values as Partial<ContactFormValues>) });

  if (!parsed.success) {
    return {
      status: "error",
      message: contactActionCopy.validation,
      fieldErrors: fieldErrors(parsed.error.flatten().fieldErrors),
    };
  }

  if (parsed.data.website) {
    return { status: "success", message: site.contact.form.success };
  }

  const submission = contactSubmissionId.safeParse(retryKey === undefined ? randomUUID() : retryKey);
  if (!submission.success) return { status: "error", message: contactActionCopy.validation };

  if (!(await passesRateLimit())) {
    return { status: "error", message: contactActionCopy.rateLimit };
  }

  const id = submission.data;
  const savedWithoutNotification = { status: "success", message: contactActionCopy.savedWithoutNotification } as const;
  const success = { status: "success", message: site.contact.form.success } as const;
  try {
    const saved = await saveContactLead(parsed.data, id);
    if (!saved.inserted) return saved.notified ? success : savedWithoutNotification;
  } catch (error) {
    console.error("Contact storage failed", id, error);
    return { status: "error", message: site.contact.form.error };
  }

  let emailId: string;
  try {
    emailId = await sendContactEmail(parsed.data, id);
  } catch (error) {
    console.error("Contact saved with notification pending", id, error);
    return savedWithoutNotification;
  }

  try {
    await recordContactNotification(id, emailId);
  } catch (error) {
    console.error("Contact notification accepted; receipt was not saved", id, emailId, error);
  }
  return success;
}
