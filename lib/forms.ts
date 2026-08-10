import { z } from "zod";

const base = z.object({
  formType: z.enum(["visit", "prayer", "bible-study", "contact"]),
  website: z.string().max(0).optional().default(""),
});

const visit = base.extend({
  formType: z.literal("visit"),
  name: z.string().trim().min(2).max(120),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().trim().max(40).optional(),
  partySize: z.coerce.number().int().min(1).max(30).default(1),
  children: z.string().trim().max(300).optional(),
  language: z.string().trim().max(80).optional(),
  accessibility: z.string().trim().max(500).optional(),
  questions: z.string().trim().max(1500).optional(),
  preferredService: z.enum(["sun-am", "sun-pm", "wed"]),
});

const prayer = base.extend({
  formType: z.literal("prayer"),
  name: z.string().trim().min(2).max(120),
  email: z.string().email().optional().or(z.literal("")),
  privacy: z.enum(["everyone", "public", "private"]),
  request: z.string().trim().min(5).max(5000),
  contactMe: z.boolean().optional().default(false),
});

const bibleStudy = base.extend({
  formType: z.literal("bible-study"),
  name: z.string().trim().min(2).max(120),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().trim().min(7).max(40),
  city: z.string().trim().min(2).max(120),
  preferredContact: z.enum(["phone", "text", "email"]),
  availability: z.string().trim().max(500).optional(),
  notes: z.string().trim().max(1200).optional(),
});

const contact = base.extend({
  formType: z.literal("contact"),
  name: z.string().trim().min(2).max(120),
  email: z.string().email(),
  message: z.string().trim().min(5).max(3000),
});

export const submissionSchema = z.discriminatedUnion("formType", [visit, prayer, bibleStudy, contact]);
export type Submission = z.infer<typeof submissionSchema>;

const bucket = new Map<string, number[]>();
export function rateLimit(key: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const existing = (bucket.get(key) ?? []).filter((stamp) => now - stamp < windowMs);
  if (existing.length >= limit) return false;
  existing.push(now);
  bucket.set(key, existing);
  return true;
}

export function originAllowed(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).origin : undefined;
  const extras = (process.env.FORM_ALLOWED_ORIGINS ?? "").split(",").map((v) => v.trim()).filter(Boolean);
  return [siteOrigin, ...extras, "http://localhost:3000"].filter(Boolean).includes(origin);
}

export async function persistSubmission(submission: Submission) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const table = process.env.SUPABASE_SUBMISSIONS_TABLE || "fpc_submissions";
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.SUBMISSION_TO_EMAIL;
  const hasStorage = Boolean(url && key);
  const hasEmail = Boolean(resendKey && to);

  if (!hasStorage && !hasEmail && process.env.NODE_ENV === "production") {
    throw new Error("No production submission destination is configured");
  }

  if (url && key) {
    const response = await fetch(`${url}/rest/v1/${table}`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ form_type: submission.formType, payload: submission, status: "new", source: "website" }),
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`Submission storage failed (${response.status})`);
  } else if (process.env.NODE_ENV !== "production") {
    console.info(`[dev submission] ${submission.formType}`);
  }

  if (resendKey && to) {
    const { website: _honeypot, ...safeSubmission } = submission;
    const text = hasStorage
      ? `A new ${submission.formType} submission was received. Review the secure submissions store for the full request.`
      : `A new ${submission.formType} submission was received. No database storage is configured, so the submitted details are included below.\n\n${JSON.stringify(safeSubmission, null, 2)}`;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.SUBMISSION_FROM_EMAIL || "FPC Wichita Website <onboarding@resend.dev>",
        to: [to],
        subject: `New FPC website ${submission.formType} submission`,
        text,
      }),
      cache: "no-store",
    });
    if (!response.ok && !hasStorage) throw new Error(`Submission email failed (${response.status})`);
  }
}
