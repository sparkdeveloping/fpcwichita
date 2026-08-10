import { NextResponse } from "next/server";
import { originAllowed, persistSubmission, rateLimit, submissionSchema } from "@/lib/forms";

export async function POST(request: Request) {
  if (!originAllowed(request)) return NextResponse.json({ ok: false, message: "Origin not allowed." }, { status: 403 });

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 24_000) return NextResponse.json({ ok: false, message: "Request too large." }, { status: 413 });

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(forwarded)) return NextResponse.json({ ok: false, message: "Too many requests. Try again shortly." }, { status: 429 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, message: "Please check the form and try again." }, { status: 422 });
  if (parsed.data.website) return NextResponse.json({ ok: true });

  try {
    await persistSubmission(parsed.data);
    return NextResponse.json({ ok: true, message: "Received. Someone from FPC can follow up when requested." });
  } catch (error) {
    console.error("FPC form submission failed", error);
    return NextResponse.json({ ok: false, message: "We could not submit this form. Please call the church office at 316-529-0600." }, { status: 503 });
  }
}
