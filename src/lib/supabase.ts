import "server-only";
import { createClient } from "@supabase/supabase-js";
import { normalizeIndustry, type ContactFormValues } from "@/lib/contact";

function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !secretKey) {
    throw new Error("Supabase contact environment variables are not configured.");
  }

  return createClient(url, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export async function saveContactLead(values: ContactFormValues, submissionId: string) {
  const { industry, industryOther } = normalizeIndustry(values);
  const client = getSupabaseAdmin();
  // An existing submission returns no inserted row. Only the request that inserts can notify.
  const { data, error } = await client
    .from("leads")
    .upsert({
      submission_id: submissionId,
      name: values.name,
      email: values.email,
      message: values.message,
      company: values.company || null,
      budget: values.budget || null,
      industry,
      industry_other: industryOther,
    }, { onConflict: "submission_id", ignoreDuplicates: true })
    .select("id")
    .maybeSingle();

  if (error) {
    throw new Error(`Supabase rejected the contact lead (${error.code}).`);
  }

  if (data) return { inserted: true, notified: false };

  const existing = await client.from("leads").select("notification_email_id").eq("submission_id", submissionId).single();
  if (existing.error) throw new Error(`Supabase could not confirm the saved lead (${existing.error.code}).`);
  return { inserted: false, notified: Boolean(existing.data.notification_email_id) };
}

export async function recordContactNotification(submissionId: string, emailId: string) {
  const { error } = await getSupabaseAdmin()
    .from("leads")
    .update({ notification_email_id: emailId })
    .eq("submission_id", submissionId)
    .select("id")
    .single();
  if (error) throw new Error(`Supabase could not record the email receipt (${error.code}).`);
}
