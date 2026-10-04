import assert from "node:assert/strict";
import { test } from "node:test";
import { TRADES } from "../lib/trades";
import type { Answers } from "../lib/types";
import { afterTaxProceeds, ownerDependenceScore, retirementGap } from "../lib/tools";
import { activeFollowUps, computeReadiness, computeValuation, type BaseInputs } from "../lib/valuation";

const small: BaseInputs = {
  revenue: [2_000_000, 2_200_000, 2_400_000],
  netProfit: 180_000,
  ownerPay: 150_000,
  addBacks: 40_000,
  state: "texas",
  metro: "major",
  yearsInBusiness: 22,
  employees: 14,
};

const bestAnswers = (slug: keyof typeof TRADES): Answers => {
  const a: Answers = {};
  for (const q of TRADES[slug].questions) {
    const best = [...q.options].sort((x, y) => (y.adj ?? 0) - (x.adj ?? 0))[0];
    a[q.id] = best.value;
  }
  return a;
};
const worstAnswers = (slug: keyof typeof TRADES): Answers => {
  const a: Answers = {};
  for (const q of TRADES[slug].questions) {
    const worst = [...q.options].sort((x, y) => (x.adj ?? 0) - (y.adj ?? 0))[0];
    a[q.id] = worst.value;
  }
  return a;
};

test("small business is valued on SDE", () => {
  const r = computeValuation(TRADES.hvac, small, {});
  assert.equal(r.basis, "SDE");
  assert.equal(r.sde, 370_000);
  assert.equal(r.earnings, 370_000);
  assert.ok(r.value.low < r.value.likely && r.value.likely < r.value.high);
});

test("large business is valued on adjusted EBITDA", () => {
  const big: BaseInputs = { ...small, revenue: [9e6, 10e6, 12e6], netProfit: 1_400_000, ownerPay: 250_000, addBacks: 50_000 };
  const r = computeValuation(TRADES.plumbing, big, {});
  assert.equal(r.basis, "EBITDA");
  assert.equal(r.sizeBand, "large");
  assert.equal(r.adjustedEbitda, 1_700_000 - Math.round(TRADES.plumbing.managerSalary * 1.25));
});

test("deterministic: same inputs give same result", () => {
  const a = bestAnswers("roofing");
  assert.deepEqual(computeValuation(TRADES.roofing, small, a), computeValuation(TRADES.roofing, small, a));
});

test("better answers give a higher value and readiness", () => {
  for (const slug of ["hvac", "plumbing", "roofing"] as const) {
    const good = computeValuation(TRADES[slug], small, bestAnswers(slug));
    const bad = computeValuation(TRADES[slug], small, worstAnswers(slug));
    assert.ok(good.value.likely > bad.value.likely, slug);
    assert.ok(good.readiness.score > bad.readiness.score, slug);
    assert.ok(bad.fixes.length === 5, `${slug} fixes`);
    assert.ok(bad.valueGap.gain > 0, `${slug} gap`);
  }
});

test("driver adjustments are capped", () => {
  for (const slug of ["hvac", "plumbing", "roofing"] as const) {
    const bad = computeValuation(TRADES[slug], small, worstAnswers(slug));
    const good = computeValuation(TRADES[slug], small, bestAnswers(slug));
    assert.ok(bad.driverAdj >= -0.4 - 1e-9, `${slug} floor ${bad.driverAdj}`);
    assert.ok(good.driverAdj <= 0.3 + 1e-9, `${slug} ceiling ${good.driverAdj}`);
  }
});

test("follow-ups trigger only when conditions apply", () => {
  const none = activeFollowUps(TRADES.hvac, { concentration: "lt10", license_holder: "several", books: "reviewed" }, small);
  assert.equal(none.find((q) => q.id === "fu_concentration_contract"), undefined);
  const some = activeFollowUps(TRADES.hvac, { concentration: "gt30", license_holder: "owner_only" }, small);
  assert.ok(some.some((q) => q.id === "fu_concentration_contract"));
  assert.ok(some.some((q) => q.id === "fu_license_successor"));
  const roofing = activeFollowUps(TRADES.roofing, { rf_storm: "gt70" }, small);
  assert.ok(roofing.some((q) => q.id === "fu_rf_storm_year"));
});

test("negative earnings produce no multiple-based value and a red flag", () => {
  const r = computeValuation(TRADES.hvac, { ...small, netProfit: -400_000, ownerPay: 0, addBacks: 0 }, {});
  assert.equal(r.value.likely, 0);
  assert.ok(r.redFlags.length > 0);
});

test("question ids are unique per trade and every driver exists", () => {
  for (const t of Object.values(TRADES)) {
    const ids = [...t.questions, ...t.followUps].map((q) => q.id);
    assert.equal(new Set(ids).size, ids.length, t.slug);
    for (const q of [...t.questions, ...t.followUps]) {
      assert.ok(t.drivers.some((d) => d.slug === q.driver), `${t.slug}:${q.id} -> ${q.driver}`);
    }
    const driverSlugs = t.drivers.map((d) => d.slug);
    assert.equal(new Set(driverSlugs).size, driverSlugs.length, `${t.slug} driver slugs`);
  }
});

test("readiness tool scores tier B answers", () => {
  const r = computeReadiness(TRADES.plumbing, bestAnswers("plumbing"));
  assert.ok(r.score >= 80, String(r.score));
});

test("after-tax proceeds", () => {
  const r = afterTaxProceeds({
    price: 1_000_000, debtPaidAtClose: 100_000, feeRate: 0.1, saleType: "asset", equipmentShare: 0.1, basis: 0,
    federalCapGainsRate: 0.2, ordinaryRate: 0.37, niit: false, stateRate: 0, deferredShare: 0.1,
  });
  assert.equal(r.fees, 100_000);
  assert.equal(r.ordinaryIncome, 100_000);
  assert.equal(r.capitalGain, 800_000);
  assert.equal(Math.round(r.totalTax), 37_000 + 160_000);
  assert.equal(Math.round(r.netProceeds), 900_000 - 197_000 - 100_000);
  assert.equal(Math.round(r.cashAtClose), 603_000 - 100_000);
});

test("retirement gap", () => {
  const r = retirementGap({ age: 60, retireAge: 62, netProceeds: 1_000_000, otherSavings: 0, monthlySpend: 5000, monthlySocialSecurity: 2000, otherMonthlyIncome: 0, withdrawalRate: 0.04 });
  assert.equal(r.annualFromPortfolio, 40_000);
  assert.equal(r.annualGap, 60_000 - 40_000 - 24_000);
  assert.ok(r.onTrack);
  assert.equal(r.yearsBeforeMedicare, 3);
});

test("owner dependence score", () => {
  assert.equal(ownerDependenceScore({}).band, "low");
  const all = Object.fromEntries(["sells", "license", "pricing", "customers", "suppliers", "schedule", "problems", "books", "vacation", "brand"].map((k) => [k, true]));
  const r = ownerDependenceScore(all);
  assert.equal(r.score, 100);
  assert.equal(r.band, "high");
});
