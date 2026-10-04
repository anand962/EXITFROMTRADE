import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { getTrade } from "@/lib/trades";
import type { Answers } from "@/lib/types";
import { computeValuation, templateExplanation, usd, type BaseInputs } from "@/lib/valuation";

/*
 * Optional AI explanation of a valuation result.
 * The server recomputes the valuation from the raw inputs, so the model only ever
 * sees numbers produced by the deterministic engine. It explains; it never values.
 * Without ANTHROPIC_API_KEY this returns the template explanation.
 */

const MODEL = "claude-opus-5-5";

const SYSTEM = `You explain business valuation results to owners of US HVAC, plumbing and roofing companies, mostly aged 50 to 70 and not finance people.

You are given a JSON result produced by a fixed valuation engine. Your job is to explain it in plain English.

Rules:
- Use only the numbers in the JSON. Never produce a different value, range, multiple or score, and never suggest the real value is higher or lower than the range.
- Do not give legal, tax, investment or appraisal advice. When those topics come up, say a CPA, attorney or advisor should look at it.
- Write 3 to 5 short paragraphs, no headings, no bullet lists, no em dashes.
- Cover: what the range means and why it is a range; the earnings figure it is based on and why; the biggest factors helping and hurting; the most valuable fixes and the value gap; what the readiness score says about how sellable the business is today.
- Be direct and warm. Talk to the owner as "you".`;

const MAX_BODY = 20_000;

export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > MAX_BODY) return NextResponse.json({ error: "Request too large" }, { status: 413 });

  let body: { trade?: string; base?: BaseInputs; answers?: Answers };
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const trade = body.trade ? getTrade(body.trade) : undefined;
  const base = sanitizeBase(body.base);
  if (!trade || !base) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  const answers = sanitizeAnswers(body.answers);

  const result = computeValuation(trade, base, answers);
  const fallback = templateExplanation(trade, result);

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ text: fallback, source: "template" });
  }

  const facts = {
    trade: trade.name,
    basis: result.basis,
    earnings: usd(result.earnings),
    sde: usd(result.sde),
    adjustedEbitda: usd(result.adjustedEbitda),
    multipleRange: `${result.multiple.low}x to ${result.multiple.high}x`,
    value: { low: usd(result.value.low), likely: usd(result.value.likely), high: usd(result.value.high) },
    confidence: result.confidence,
    confidenceReasons: result.confidenceReasons,
    helping: result.topUp.map((d) => ({ driver: d.name, effect: usd(d.dollars) })),
    hurting: result.topDown.map((d) => ({ driver: d.name, effect: usd(Math.abs(d.dollars)) })),
    topFixes: result.fixes.map((f) => ({ action: f.action, roughValue: usd(f.dollars) })),
    valueAfterFixes: usd(result.valueGap.likelyAfterFixes),
    readinessScore: result.readiness.score,
    readinessComponents: result.readiness.components,
    warnings: result.redFlags,
    notes: result.notes,
  };

  try {
    const client = new Anthropic();
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 4000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" },
      system: SYSTEM,
      messages: [{ role: "user", content: `Here is the valuation result:\n${JSON.stringify(facts, null, 2)}` }],
    });
    if (response.stop_reason === "refusal") {
      return NextResponse.json({ text: fallback, source: "template" });
    }
    const text = response.content
      .map((b) => (b.type === "text" ? b.text : ""))
      .join("")
      .trim();
    return NextResponse.json({ text: text || fallback, source: text ? "ai" : "template" });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) {
      console.warn("explain: rate limited");
    } else if (err instanceof Anthropic.APIError) {
      console.error("explain: API error", err.status, err.message);
    } else {
      console.error("explain: unexpected error", err);
    }
    return NextResponse.json({ text: fallback, source: "template" });
  }
}

function num(v: unknown): number {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? Math.max(-1e9, Math.min(1e9, n)) : 0;
}

function sanitizeBase(b: unknown): BaseInputs | null {
  if (!b || typeof b !== "object") return null;
  const o = b as Record<string, unknown>;
  const rev = Array.isArray(o.revenue) ? o.revenue : [];
  const metro = o.metro === "major" || o.metro === "rural" ? o.metro : "mid";
  return {
    revenue: [num(rev[0]), num(rev[1]), num(rev[2])],
    netProfit: num(o.netProfit),
    ownerPay: num(o.ownerPay),
    addBacks: num(o.addBacks),
    state: typeof o.state === "string" ? o.state.slice(0, 40) : "other",
    metro,
    yearsInBusiness: num(o.yearsInBusiness),
    employees: num(o.employees),
  };
}

function sanitizeAnswers(a: unknown): Answers {
  const out: Answers = {};
  if (!a || typeof a !== "object") return out;
  for (const [k, v] of Object.entries(a as Record<string, unknown>).slice(0, 80)) {
    if (typeof v === "string" && k.length < 60) out[k] = v.slice(0, 60);
  }
  return out;
}
