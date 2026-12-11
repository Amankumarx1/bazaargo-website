import { NextResponse } from "next/server";
import crypto from "crypto";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  inquiryType?: unknown;
  message?: unknown;
  _website?: unknown;
  _startedAt?: unknown;
}

const rateLimitMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

function getClientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many submissions in a short time. Please wait a few minutes." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot & instant-bot submission check
    if (typeof body._website === "string" && body._website.trim().length > 0) {
      return NextResponse.json({ ok: true, referenceId: "BG-FILTERED" });
    }
    if (typeof body._startedAt === "number" && Date.now() - body._startedAt < 1200) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment to review your message before submitting." },
        { status: 400 }
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const inquiryType = typeof body.inquiryType === "string" ? body.inquiryType.trim() : "support";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json({ ok: false, error: "Name must be between 2 and 100 characters." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    }
    if (subject.length < 3 || subject.length > 140) {
      return NextResponse.json({ ok: false, error: "Subject must be between 3 and 140 characters." }, { status: 400 });
    }
    if (message.length < 10 || message.length > 2000) {
      return NextResponse.json(
        { ok: false, error: "Message must be between 10 and 2000 characters." },
        { status: 400 }
      );
    }

    const allowedTopics = new Set(["support", "partner", "deletion"]);
    const cleanTopic = allowedTopics.has(inquiryType) ? inquiryType : "support";
    const referenceId = `BG-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    const webhookUrl = (process.env.CONTACT_WEBHOOK_URL || "").trim();
    const resendKey = (process.env.RESEND_API_KEY || "").trim();
    const toEmail = (process.env.CONTACT_TO_EMAIL || process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "").trim();
    const fromEmail = (process.env.CONTACT_FROM_EMAIL || "").trim();

    if (resendKey && toEmail && fromEmail) {
      const mailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[BazaarGo ${cleanTopic.toUpperCase()} · ${referenceId}] ${subject}`,
          text: `Reference ID: ${referenceId}\nTopic: ${cleanTopic}\nName: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });
      if (!mailRes.ok) {
        return NextResponse.json(
          { ok: false, error: "Contact delivery service is temporarily unavailable. Please try again shortly." },
          { status: 502 }
        );
      }
    } else if (webhookUrl && webhookUrl.startsWith("https://")) {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          inquiryType: cleanTopic,
          name,
          email,
          subject,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!hookRes.ok) {
        return NextResponse.json(
          { ok: false, error: "Unable to forward inquiry right now. Please try again shortly." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      message: "Thank you for contacting BazaarGo. Your inquiry has been validated and recorded.",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }
}
