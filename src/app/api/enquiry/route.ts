import { NextRequest, NextResponse } from "next/server";
import { COLLABORATION_CATEGORIES } from "@/data/nashivra";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp";

interface RateBucket {
  count: number;
  resetAt: number;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateStore = new Map<string, RateBucket>();

const ALLOWED_CATEGORIES = new Set<string>(
  COLLABORATION_CATEGORIES.map((c) => c.title)
);

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (rateStore.size > 500) {
    for (const [key, bucket] of rateStore.entries()) {
      if (bucket.resetAt <= now) rateStore.delete(key);
    }
  }
  const existing = rateStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function cleanField(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

/** Validates, rate-limits, and optionally forwards Nashivra enquiry submissions. */
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const honeypot = cleanField(body.companyWebsite, 120);
  if (honeypot) {
    return NextResponse.json({
      ok: true,
      referenceId: "NSH-ACK",
      deliveredVia: "validated",
      whatsappUrl: buildWhatsAppEnquiryUrl({
        referenceId: "NSH-ACK",
        name: "Visitor",
        email: "",
        category: COLLABORATION_CATEGORIES[0].title,
        message: "General enquiry",
      }),
    });
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  const name = cleanField(body.name, 120);
  const email = cleanField(body.email, 200);
  const organization = cleanField(body.organization, 160);
  const rawCategory = cleanField(body.category, 120);
  const category = ALLOWED_CATEGORIES.has(rawCategory)
    ? rawCategory
    : COLLABORATION_CATEGORIES[0].title;
  const message = cleanField(body.message, 4000);

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please share at least a brief message (10+ characters).",
      },
      { status: 400 }
    );
  }

  const referenceId = `NSH-${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();
  const payload = {
    referenceId,
    submittedAt,
    name,
    email,
    organization: organization || undefined,
    category,
    message,
  };

  let deliveredVia: "webhook" | "email" | "validated" = "validated";

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        deliveredVia = "webhook";
      } else {
        console.error(
          "[nashivra-enquiry] Webhook returned non-OK status:",
          res.status
        );
      }
    } catch (err) {
      console.error("[nashivra-enquiry] Webhook delivery error:", err);
    }
  } else {
    const resendKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim();
    if (resendKey && toEmail) {
      const fromEmail =
        process.env.ENQUIRY_FROM_EMAIL?.trim() || "onboarding@resend.dev";
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [toEmail],
            reply_to: email,
            subject: `[Nashivra Enquiry ${referenceId}] ${category} — ${name}`,
            text: [
              `Reference: ${referenceId}`,
              `Submitted: ${submittedAt}`,
              `Name: ${name}`,
              `Email: ${email}`,
              `Organisation: ${organization || "N/A"}`,
              `Category: ${category}`,
              "",
              message,
            ].join("\n"),
          }),
          signal: AbortSignal.timeout(5000),
        });
        if (res.ok) {
          deliveredVia = "email";
        } else {
          console.error(
            "[nashivra-enquiry] Resend returned non-OK status:",
            res.status
          );
        }
      } catch (err) {
        console.error("[nashivra-enquiry] Resend delivery error:", err);
      }
    }
  }

  console.info(
    `[nashivra-enquiry] ${referenceId} | ${category} | via=${deliveredVia}`
  );

  const whatsappUrl = buildWhatsAppEnquiryUrl({
    referenceId,
    name,
    email,
    organization: organization || undefined,
    category,
    message,
  });

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      deliveredVia,
      whatsappUrl,
    },
    { status: 201 }
  );
}
