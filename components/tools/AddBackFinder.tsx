"use client";

import Link from "next/link";
import { useState } from "react";
import { ADD_BACK_CATEGORIES } from "@/lib/tools";
import { MoneyInput, fmt, toNum } from "./MoneyInput";

export function AddBackFinder() {
  const [profit, setProfit] = useState("");
  const [vals, setVals] = useState<Record<string, string>>({});
  const owner = toNum(vals.owner_salary ?? "") + toNum(vals.owner_benefits ?? "");
  const other = ADD_BACK_CATEGORIES.filter((c) => c.id !== "owner_salary" && c.id !== "owner_benefits").reduce(
    (s, c) => s + toNum(vals[c.id] ?? ""),
    0
  );
  const sde = toNum(profit) + owner + other;

  return (
    <div>
      <div className="field">
        <label htmlFor="profit">Net profit before income tax, last full year</label>
        <p className="why">From your P&amp;L or tax return.</p>
        <MoneyInput id="profit" value={profit} onChange={setProfit} placeholder="180,000" />
      </div>
      {ADD_BACK_CATEGORIES.map((c) => (
        <div className="field" key={c.id}>
          <label htmlFor={c.id}>{c.label}</label>
          <p className="why">{c.hint}</p>
          <MoneyInput id={c.id} value={vals[c.id] ?? ""} onChange={(v) => setVals((x) => ({ ...x, [c.id]: v }))} placeholder="0" />
        </div>
      ))}
      <div className="card">
        <div className="stat-row">
          <div className="stat">
            <div className="k">Your pay and benefits</div>
            <div className="n">{fmt(owner)}</div>
          </div>
          <div className="stat">
            <div className="k">Other add-backs</div>
            <div className="n">{fmt(other)}</div>
          </div>
          <div className="stat">
            <div className="k">Estimated SDE</div>
            <div className="n">{fmt(sde)}</div>
          </div>
        </div>
        <p className="small muted" style={{ marginTop: 12 }}>
          In the valuation calculator, enter your pay as &quot;what the business paid you&quot; and {fmt(other)} as
          add-backs. Only claim add-backs you can document: buyers will ask for proof.
        </p>
        <div className="btn-row">
          <Link className="btn" href="/hvac/valuation">HVAC valuation</Link>
          <Link className="btn" href="/plumbing/valuation">Plumbing valuation</Link>
          <Link className="btn" href="/roofing/valuation">Roofing valuation</Link>
        </div>
      </div>
    </div>
  );
}
