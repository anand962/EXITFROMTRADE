import { METRO_OPTIONS, getState } from "./states";
import { getDriver } from "./trades";
import {
  READINESS_WEIGHTS,
  type Answers,
  type MultipleRange,
  type Question,
  type ReadinessComponent,
  type Trade,
  type TriggerContext,
} from "./types";

/*
 * Deterministic valuation engine. The same inputs always give the same answer.
 * AI never changes these numbers; it can only explain them (see app/api/explain).
 *
 * Method, in order:
 *   1. Earnings base: SDE for smaller businesses, adjusted EBITDA for larger ones.
 *   2. Base multiple range by trade and size band.
 *   3. Driver adjustments from the owner's answers, summed per driver and capped.
 *   4. Geography adjustment (state and metro size), capped.
 *   5. Low / likely / high range, widened when confidence is low.
 */

export const LIMITS = {
  /** Revenue at or above which we value on adjusted EBITDA. */
  ebitdaRevenueThreshold: 5_000_000,
  /** Adjusted EBITDA at or above which we value on EBITDA regardless of revenue. */
  ebitdaEarningsThreshold: 1_000_000,
  largeBandRevenue: 10_000_000,
  maxUpAdj: 0.3,
  maxDownAdj: -0.4,
  maxGeoAdj: 0.08,
  maxFollowUps: 8,
} as const;

export interface BaseInputs {
  /** Revenue for the last three full years, oldest first. */
  revenue: [number, number, number];
  /** Pre-tax net profit for the most recent full year. */
  netProfit: number;
  /** Salary, benefits and distributions paid to the owner(s). */
  ownerPay: number;
  /** One-off and personal expenses a buyer would not incur. */
  addBacks: number;
  /** State slug from lib/states, or "other". */
  state: string;
  metro: "major" | "mid" | "rural";
  yearsInBusiness: number;
  employees: number;
}

export interface DriverImpact {
  slug: string;
  name: string;
  adj: number;
  dollars: number;
}

export interface Fix {
  questionId: string;
  driver: string;
  action: string;
  gainAdj: number;
  dollars: number;
}

export interface ValuationResult {
  trade: string;
  basis: "SDE" | "EBITDA";
  sde: number;
  adjustedEbitda: number;
  earnings: number;
  sizeBand: "small" | "mid" | "large";
  baseMultiple: MultipleRange;
  driverAdj: number;
  geoAdj: number;
  multiple: MultipleRange;
  value: { low: number; likely: number; high: number };
  confidence: "high" | "medium" | "low";
  confidenceReasons: string[];
  drivers: DriverImpact[];
  topUp: DriverImpact[];
  topDown: DriverImpact[];
  fixes: Fix[];
  valueGap: { likelyAfterFixes: number; gain: number };
  readiness: { score: number; components: Record<ReadinessComponent, number> };
  redFlags: string[];
  revenueTrend: number | null;
  sdeMargin: number | null;
  notes: string[];
}

export function computeSde(base: BaseInputs): number {
  return base.netProfit + base.ownerPay + base.addBacks;
}

export function managerSalaryFor(trade: Trade, revenue: number): number {
  return revenue >= LIMITS.largeBandRevenue ? Math.round(trade.managerSalary * 1.25) : trade.managerSalary;
}

export function triggerContext(base: BaseInputs): TriggerContext {
  const latest = base.revenue[2];
  const oldest = base.revenue[0];
  return {
    sdeMargin: latest > 0 ? computeSde(base) / latest : null,
    revenueTrend: oldest > 0 && latest > 0 ? (latest - oldest) / oldest : null,
  };
}

/** Tier C follow-ups triggered by the answers so far, in priority order, capped. */
export function activeFollowUps(trade: Trade, answers: Answers, base: BaseInputs): Question[] {
  const ctx = triggerContext(base);
  return trade.followUps.filter((q) => q.when?.(answers, ctx)).slice(0, LIMITS.maxFollowUps);
}

function trendAdj(base: BaseInputs): number {
  const [r1, , r3] = base.revenue;
  if (r1 <= 0 || r3 <= 0) return 0;
  const cagr = Math.pow(r3 / r1, 1 / 2) - 1;
  if (cagr >= 0.1) return 0.06;
  if (cagr >= 0.03) return 0.03;
  if (cagr >= -0.03) return 0;
  if (cagr >= -0.1) return -0.05;
  return -0.1;
}

function tenureAdj(years: number): number {
  if (years < 5) return -0.06;
  if (years < 10) return 0;
  if (years < 20) return 0.01;
  return 0.02;
}

function chosenOption(q: Question, answers: Answers) {
  const v = answers[q.id];
  return v === undefined ? undefined : q.options.find((o) => o.value === v);
}

function bestAdj(q: Question): number {
  return Math.max(...q.options.map((o) => o.adj ?? 0));
}

/** Sum of capped driver adjustments for a given set of per-question choices. */
function cappedTotal(perDriver: Map<string, number>): number {
  let up = 0;
  let down = 0;
  for (const v of perDriver.values()) {
    if (v > 0) up += v;
    else down += v;
  }
  return Math.min(up, LIMITS.maxUpAdj) + Math.max(down, LIMITS.maxDownAdj);
}

export function computeValuation(trade: Trade, base: BaseInputs, answers: Answers): ValuationResult {
  const notes: string[] = [];
  const latestRevenue = base.revenue[2];
  const sde = computeSde(base);
  const adjustedEbitda = sde - managerSalaryFor(trade, latestRevenue);

  const useEbitda =
    adjustedEbitda > 0 &&
    (latestRevenue >= LIMITS.ebitdaRevenueThreshold || adjustedEbitda >= LIMITS.ebitdaEarningsThreshold);
  const basis: "SDE" | "EBITDA" = useEbitda ? "EBITDA" : "SDE";
  const sizeBand = !useEbitda ? "small" : latestRevenue >= LIMITS.largeBandRevenue ? "large" : "mid";
  const baseMultiple =
    sizeBand === "small" ? trade.multiples.sde : sizeBand === "mid" ? trade.multiples.ebitdaMid : trade.multiples.ebitdaLarge;
  const earnings = useEbitda ? adjustedEbitda : sde;

  // Driver adjustments: Tier B questions plus whichever Tier C follow-ups are active.
  const asked = [...trade.questions, ...activeFollowUps(trade, answers, base)];
  const perDriver = new Map<string, number>();
  const add = (driver: string, v: number) => perDriver.set(driver, (perDriver.get(driver) ?? 0) + v);

  add("growth-trend", trendAdj(base) + tenureAdj(base.yearsInBusiness));

  const readinessSums = emptyReadiness();
  const redFlags: string[] = [];
  let answeredCount = 0;
  let unsureCount = 0;

  for (const q of asked) {
    const opt = chosenOption(q, answers);
    if (!opt) continue;
    answeredCount++;
    if (opt.value === "unsure" || opt.value === "unknown") unsureCount++;
    add(q.driver, opt.adj ?? 0);
    if (opt.readiness) {
      for (const [k, v] of Object.entries(opt.readiness) as [ReadinessComponent, number][]) readinessSums[k].push(v);
    }
    if (opt.redFlag) redFlags.push(opt.redFlag);
  }

  const driverAdj = cappedTotal(perDriver);

  const state = getState(base.state);
  const metro = METRO_OPTIONS.find((m) => m.value === base.metro);
  const rawGeo = (state?.geoAdj[trade.slug] ?? 0) + (metro?.adj ?? 0);
  const geoAdj = Math.max(-LIMITS.maxGeoAdj, Math.min(LIMITS.maxGeoAdj, rawGeo));
  if (!state) notes.push("Your state is not one of our launch states yet, so no state adjustment was applied.");

  const factor = 1 + driverAdj + geoAdj;
  const multiple: MultipleRange = {
    low: round2(baseMultiple.low * factor),
    mid: round2(baseMultiple.mid * factor),
    high: round2(baseMultiple.high * factor),
  };

  // Confidence: how complete and how certain the inputs are.
  const confidenceReasons: string[] = [];
  const completeness = asked.length ? answeredCount / asked.length : 0;
  if (completeness < 0.8) confidenceReasons.push("Several questions were skipped.");
  if (unsureCount > 0) confidenceReasons.push("Some answers were marked as unsure.");
  if (answers.books === "shoebox") confidenceReasons.push("Profit figures are not backed by accrual books.");
  if (base.revenue.some((r) => r <= 0)) confidenceReasons.push("Three full years of revenue were not provided.");
  const confidence: ValuationResult["confidence"] =
    confidenceReasons.length === 0 ? "high" : confidenceReasons.length === 1 ? "medium" : "low";
  const widen = confidence === "low" ? 0.08 : confidence === "medium" ? 0.04 : 0;

  const positive = earnings > 0;
  const value = positive
    ? {
        low: roundTo(earnings * multiple.low * (1 - widen), 5000),
        likely: roundTo(earnings * multiple.mid, 5000),
        high: roundTo(earnings * multiple.high * (1 + widen), 5000),
      }
    : { low: 0, likely: 0, high: 0 };
  if (!positive) {
    redFlags.unshift(
      "After paying a replacement manager or owner, the business does not show positive earnings. Buyers would typically value it on equipment, vehicles and customer list rather than on a profit multiple."
    );
  }

  // Scale driver dollars so they add up to the capped total (keeps the report honest).
  const rawUp = [...perDriver.values()].filter((v) => v > 0).reduce((s, v) => s + v, 0);
  const rawDown = [...perDriver.values()].filter((v) => v < 0).reduce((s, v) => s + v, 0);
  const upScale = rawUp > LIMITS.maxUpAdj ? LIMITS.maxUpAdj / rawUp : 1;
  const downScale = rawDown < LIMITS.maxDownAdj ? LIMITS.maxDownAdj / rawDown : 1;
  const dollarsPerAdj = positive ? earnings * baseMultiple.mid : 0;

  const drivers: DriverImpact[] = [...perDriver.entries()]
    .map(([slug, adj]) => {
      const scaled = adj * (adj > 0 ? upScale : downScale);
      return {
        slug,
        name: getDriver(trade, slug)?.name ?? slug,
        adj: round3(scaled),
        dollars: roundTo(dollarsPerAdj * scaled, 1000),
      };
    })
    .filter((d) => d.adj !== 0)
    .sort((a, b) => b.adj - a.adj);
  const topUp = drivers.filter((d) => d.adj > 0).slice(0, 3);
  const topDown = drivers
    .filter((d) => d.adj < 0)
    .sort((a, b) => a.adj - b.adj)
    .slice(0, 3);

  // Fixes: the answers with the most room to improve, ranked by dollar impact.
  const candidates: Fix[] = [];
  for (const q of asked) {
    const opt = chosenOption(q, answers);
    if (!opt) continue;
    const gainAdj = bestAdj(q) - (opt.adj ?? 0);
    if (gainAdj <= 0.005) continue;
    candidates.push({
      questionId: q.id,
      driver: q.driver,
      action: q.fix ?? getDriver(trade, q.driver)?.howToImprove[0] ?? "Improve this area",
      gainAdj: round3(gainAdj),
      dollars: roundTo(dollarsPerAdj * gainAdj, 1000),
    });
  }
  const fixes = candidates.sort((a, b) => b.gainAdj - a.gainAdj).slice(0, 5);

  // Value gap: re-run the capped total as if the top fixes were made.
  const improved = new Map(perDriver);
  for (const f of fixes) improved.set(f.driver, (improved.get(f.driver) ?? 0) + f.gainAdj);
  const improvedFactor = 1 + cappedTotal(improved) + geoAdj;
  const likelyAfterFixes = positive ? roundTo(earnings * baseMultiple.mid * improvedFactor, 5000) : 0;

  const readiness = scoreReadiness(readinessSums);

  const ctx = triggerContext(base);
  if (ctx.revenueTrend !== null && ctx.revenueTrend < -0.2) {
    redFlags.push("Revenue has fallen more than 20% over three years. Buyers will want a clear explanation and evidence of recovery.");
  }
  if (basis === "EBITDA") {
    notes.push(
      `At this size buyers usually price on adjusted EBITDA: your SDE minus a market salary of about $${managerSalaryFor(trade, latestRevenue).toLocaleString("en-US")} for a manager to replace you.`
    );
  } else {
    notes.push("At this size buyers usually price on Seller's Discretionary Earnings (SDE): profit plus owner pay plus add-backs.");
  }

  return {
    trade: trade.slug,
    basis,
    sde: Math.round(sde),
    adjustedEbitda: Math.round(adjustedEbitda),
    earnings: Math.round(earnings),
    sizeBand,
    baseMultiple,
    driverAdj: round3(driverAdj),
    geoAdj: round3(geoAdj),
    multiple,
    value,
    confidence,
    confidenceReasons,
    drivers,
    topUp,
    topDown,
    fixes,
    valueGap: { likelyAfterFixes, gain: Math.max(0, likelyAfterFixes - value.likely) },
    readiness,
    redFlags,
    revenueTrend: ctx.revenueTrend,
    sdeMargin: ctx.sdeMargin,
    notes,
  };
}

function emptyReadiness(): Record<ReadinessComponent, number[]> {
  return { ownerDependence: [], financials: [], team: [], recurring: [], concentration: [], processes: [] };
}

/** Weighted 0 to 100 score. Components with no answers count as neutral (50). */
export function scoreReadiness(sums: Record<ReadinessComponent, number[]>): ValuationResult["readiness"] {
  const components = {} as Record<ReadinessComponent, number>;
  let score = 0;
  for (const k of Object.keys(READINESS_WEIGHTS) as ReadinessComponent[]) {
    const vals = sums[k];
    const avg = vals.length ? vals.reduce((s, v) => s + v, 0) / vals.length : 0.5;
    components[k] = Math.round(avg * 100);
    score += avg * READINESS_WEIGHTS[k];
  }
  return { score: Math.round(score), components };
}

/** Readiness from Tier B answers alone, for the standalone exit readiness tool. */
export function computeReadiness(trade: Trade, answers: Answers): ValuationResult["readiness"] & { redFlags: string[] } {
  const sums = emptyReadiness();
  const redFlags: string[] = [];
  for (const q of trade.questions) {
    const opt = chosenOption(q, answers);
    if (!opt) continue;
    if (opt.readiness) {
      for (const [k, v] of Object.entries(opt.readiness) as [ReadinessComponent, number][]) sums[k].push(v);
    }
    if (opt.redFlag) redFlags.push(opt.redFlag);
  }
  return { ...scoreReadiness(sums), redFlags };
}

/** Plain-English summary built only from the computed result. Used when AI is unavailable. */
export function templateExplanation(trade: Trade, r: ValuationResult): string {
  if (r.value.likely <= 0) {
    return `Based on what you entered, your ${trade.noun} does not currently show earnings a buyer would pay a multiple for once the owner's role is paid at market rate. That does not mean it is worth nothing: equipment, vehicles, customer lists and your team still have value, and the fixes below show where profit could come from.`;
  }
  const up = r.topUp.map((d) => d.name.toLowerCase());
  const down = r.topDown.map((d) => d.name.toLowerCase());
  const parts = [
    `We valued your ${trade.noun} on ${r.basis === "SDE" ? "Seller's Discretionary Earnings" : "adjusted EBITDA"} of ${usd(r.earnings)}, using a multiple of about ${r.multiple.low}x to ${r.multiple.high}x. That gives a likely value around ${usd(r.value.likely)}, within a range of ${usd(r.value.low)} to ${usd(r.value.high)}.`,
  ];
  if (up.length) parts.push(`What helps you most: ${listJoin(up)}.`);
  if (down.length) parts.push(`What holds the price back: ${listJoin(down)}.`);
  if (r.valueGap.gain > 0) {
    parts.push(`If you worked on the top fixes over the next two to three years, the same profit could be worth roughly ${usd(r.valueGap.likelyAfterFixes)}, before any profit growth.`);
  }
  parts.push(`Your exit readiness score is ${r.readiness.score} out of 100.`);
  return parts.join(" ");
}

export function usd(n: number): string {
  if (Math.abs(n) >= 1_000_000) return `$${(n / 1_000_000).toFixed(n >= 10_000_000 ? 1 : 2)}M`;
  if (Math.abs(n) >= 1000) return `$${Math.round(n / 1000).toLocaleString("en-US")}K`;
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

function listJoin(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}
function round3(n: number) {
  return Math.round(n * 1000) / 1000;
}
function roundTo(n: number, step: number) {
  return Math.round(n / step) * step;
}
