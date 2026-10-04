"use client";

import Link from "next/link";
import { useState } from "react";
import { retirementGap } from "@/lib/tools";
import { MoneyInput, fmt, toNum } from "./MoneyInput";

export function RetirementGap() {
  const [age, setAge] = useState("60");
  const [retireAge, setRetireAge] = useState("63");
  const [proceeds, setProceeds] = useState("2,000,000");
  const [savings, setSavings] = useState("400,000");
  const [spend, setSpend] = useState("9,000");
  const [ss, setSs] = useState("3,200");
  const [other, setOther] = useState("0");
  const [rate, setRate] = useState("4");

  const r = retirementGap({
    age: toNum(age),
    retireAge: toNum(retireAge),
    netProceeds: toNum(proceeds),
    otherSavings: toNum(savings),
    monthlySpend: toNum(spend),
    monthlySocialSecurity: toNum(ss),
    otherMonthlyIncome: toNum(other),
    withdrawalRate: toNum(rate) / 100,
  });

  return (
    <div className="grid two" style={{ alignItems: "start" }}>
      <div>
        <div className="row3">
          <div className="field"><label htmlFor="age">Your age</label><input id="age" type="text" inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value)} /></div>
          <div className="field"><label htmlFor="ra">Age you want to retire</label><input id="ra" type="text" inputMode="numeric" value={retireAge} onChange={(e) => setRetireAge(e.target.value)} /></div>
        </div>
        <div className="field">
          <label htmlFor="proceeds">Expected net proceeds from the sale (after tax and debt)</label>
          <p className="why">Use the <Link href="/tools/after-tax-proceeds">after-tax estimator</Link> if you are not sure. Count cash at closing, not earnouts.</p>
          <MoneyInput id="proceeds" value={proceeds} onChange={setProceeds} />
        </div>
        <div className="field"><label htmlFor="savings">Other retirement savings and investments</label><MoneyInput id="savings" value={savings} onChange={setSavings} /></div>
        <div className="field"><label htmlFor="spend">Monthly spending you want in retirement</label><p className="why">Include health insurance if you retire before 65.</p><MoneyInput id="spend" value={spend} onChange={setSpend} /></div>
        <div className="field"><label htmlFor="ss">Expected monthly Social Security (household)</label><MoneyInput id="ss" value={ss} onChange={setSs} /></div>
        <div className="field"><label htmlFor="other">Other monthly income (rent from your building, pensions)</label><MoneyInput id="other" value={other} onChange={setOther} /></div>
        <div className="field">
          <label htmlFor="rate">Withdrawal rate (%)</label>
          <p className="why">3.5% to 4% is a common guideline for a 30-year retirement.</p>
          <input id="rate" type="text" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} />
        </div>
      </div>
      <div className="card" style={{ position: "sticky", top: 90 }}>
        <h3>{r.onTrack ? "You look on track" : "You have a gap"}</h3>
        <table>
          <tbody>
            <tr><td>Money to invest</td><td>{fmt(r.investable)}</td></tr>
            <tr><td>Yearly income it may support</td><td>{fmt(r.annualFromPortfolio)}</td></tr>
            <tr><td>Social Security and other income</td><td>{fmt(r.annualOtherIncome)}</td></tr>
            <tr><td>Yearly spending</td><td>{fmt(r.annualNeed)}</td></tr>
            <tr><th>{r.annualGap > 0 ? "Yearly shortfall" : "Yearly surplus"}</th><th>{fmt(Math.abs(r.annualGap))}</th></tr>
          </tbody>
        </table>
        {r.capitalShortfall > 0 && (
          <p style={{ marginTop: 12 }}>
            To close the gap you would need about <strong>{fmt(r.capitalShortfall)}</strong> more invested, or lower
            spending. Raising your sale price through the fixes in your valuation report is one way to get there.
          </p>
        )}
        {r.yearsBeforeMedicare > 0 && (
          <div className="callout warn small">
            You plan to retire {r.yearsBeforeMedicare} year{r.yearsBeforeMedicare > 1 ? "s" : ""} before Medicare starts at
            65. Make sure your spending includes private health insurance.
          </div>
        )}
        <p className="small muted">
          A rough guide, not a financial plan. It ignores inflation differences, taxes on withdrawals, investment returns
          and timing. A fee-only financial planner can build the real plan.
        </p>
      </div>
    </div>
  );
}
