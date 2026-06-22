import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9][0-9\s().-]{6,24}$/;

export async function POST(request: Request) {
  const body = await request.json();

  if (body.website) {
    return NextResponse.json({ ok: false, error: "Spam blocked" }, { status: 400 });
  }

  if (!body.name || String(body.name).trim().length < 2) {
    return NextResponse.json({ ok: false, error: "Name is required" }, { status: 400 });
  }

  if (!emailPattern.test(String(body.email || "").trim())) {
    return NextResponse.json({ ok: false, error: "Valid email is required" }, { status: 400 });
  }

  if (!phonePattern.test(String(body.phone || "").trim())) {
    return NextResponse.json({ ok: false, error: "Valid phone is required" }, { status: 400 });
  }

  const payload = {
    recipientEmail: process.env.INQUIRY_RECEIVER_EMAIL || "kennyw@ningbotarget.com",
    name: String(body.name || "").trim(),
    email: String(body.email || "").trim(),
    phone: String(body.phone || "").trim(),
    company: String(body.company || "").trim(),
    country: String(body.country || "").trim(),
    requirement: String(body.requirement || "").trim(),
    message: String(body.message || "").trim(),
    submittedAt: new Date().toISOString()
  };

  if (process.env.INQUIRY_WEBHOOK_URL) {
    const response = await fetch(process.env.INQUIRY_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      return NextResponse.json({ ok: false, error: "Inquiry delivery failed" }, { status: 502 });
    }
  }

  return NextResponse.json({ ok: true });
}
