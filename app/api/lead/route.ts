import { NextResponse } from "next/server";

/*
 * Phase 1 lead capture. Validates the request and forwards it to LEAD_WEBHOOK_URL
 * (a CRM, Zapier or email service) when configured. Without a webhook the lead is
 * only logged, which is fine for local development but NOT for production.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 5000) return NextResponse.json({ error: "Request too large" }, { status: 413 });
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";
  if (!EMAIL.test(email)) return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  if (body.consent !== true) return NextResponse.json({ error: "Consent required" }, { status: 400 });

  const lead = {
    email,
    trade: typeof body.trade === "string" ? body.trade.slice(0, 20) : null,
    state: typeof body.state === "string" ? body.state.slice(0, 40) : null,
    timeline: typeof body.timeline === "string" ? body.timeline.slice(0, 20) : null,
    summary: body.summary && typeof body.summary === "object" ? body.summary : null,
    consentAt: new Date().toISOString(),
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!res.ok) throw new Error(`webhook ${res.status}`);
    } catch (err) {
      console.error("lead: webhook failed", err);
      return NextResponse.json({ error: "Could not save" }, { status: 502 });
    }
  } else {
    console.info("lead (no LEAD_WEBHOOK_URL set):", lead.trade, lead.state, lead.timeline);
  }

  return NextResponse.json({ ok: true });
}
