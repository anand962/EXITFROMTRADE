"use client";

import { useState } from "react";
import { STATES } from "@/lib/states";
import { afterTaxProceeds } from "@/lib/tools";
import { MoneyInput, fmt, toNum } from "./MoneyInput";

export function AfterTax() {
  const [price, setPrice] = useState("3,000,000");
  const [debt, setDebt] = useState("0");
  const [fees, setFees] = useState("6");
  const [saleType, setSaleType] = useState<"asset" | "stock">("asset");
  const [equip, setEquip] = useState("15");
  const [basis, setBasis] = useState("0");
  const [state, setState] = useState("texas");
  const [otherRate, setOtherRate] = useState("5");
  const [capRate, setCapRate] = useState("0.20");
  const [ordRate, setOrdRate] = useState("0.37");
  const [niit, setNiit] = useState(false);
  const [deferred, setDeferred] = useState("10");

  const st = STATES.find((s) => s.slug === state);
  const r = afterTaxProceeds({
    price: toNum(price),
    debtPaidAtClose: toNum(debt),
    feeRate: toNum(fees) / 100,
    saleType,
    equipmentShare: toNum(equip) / 100,
    basis: toNum(basis),
    federalCapGainsRate: Number(capRate),
    ordinaryRate: Number(ordRate),
    niit,
    stateRate: st ? st.incomeTaxRate : toNum(otherRate) / 100,
    deferredShare: toNum(deferred) / 100,
  });

  return (
    <div className="grid two" style={{ alignItems: "start" }}>
      <div>
        <div className="field">
          <label htmlFor="price">Sale price</label>
          <MoneyInput id="price" value={price} onChange={setPrice} />
        </div>
        <div className="field">
          <label htmlFor="debt">Business debt paid off at closing</label>
          <MoneyInput id="debt" value={debt} onChange={setDebt} />
        </div>
        <div className="field">
          <label htmlFor="fees">Broker, legal and accounting fees (% of price)</label>
          <input id="fees" type="text" inputMode="decimal" value={fees} onChange={(e) => setFees(e.target.value)} />
        </div>
        <div className="field">
          <span className="label">Deal type</span>
          <div className="choices">
            {(["asset", "stock"] as const).map((t) => (
              <label key={t} className={`choice ${saleType === t ? "selected" : ""}`}>
                <input type="radio" name="saleType" checked={saleType === t} onChange={() => setSaleType(t)} />
                <span>{t === "asset" ? "Asset sale (most common)" : "Stock or membership interest sale"}</span>
              </label>
            ))}
          </div>
        </div>
        {saleType === "asset" && (
          <div className="field">
            <label htmlFor="equip">Share of price for trucks and equipment you have depreciated (%)</label>
            <p className="why">Taxed as ordinary income (depreciation recapture). We assume fully depreciated.</p>
            <input id="equip" type="text" inputMode="decimal" value={equip} onChange={(e) => setEquip(e.target.value)} />
          </div>
        )}
        <div className="field">
          <label htmlFor="basis">Your tax basis in the business</label>
          <p className="why">Often small for founders. Your CPA can tell you.</p>
          <MoneyInput id="basis" value={basis} onChange={setBasis} />
        </div>
        <div className="field">
          <label htmlFor="state">State</label>
          <select id="state" value={state} onChange={(e) => setState(e.target.value)}>
            {STATES.map((s) => (
              <option key={s.slug} value={s.slug}>{s.name} (about {(s.incomeTaxRate * 100).toFixed(2).replace(/\.?0+$/, "")}%)</option>
            ))}
            <option value="other">Another state</option>
          </select>
          {!st && (
            <div style={{ marginTop: 8 }}>
              <label htmlFor="otherRate" className="small">Your state&apos;s top income tax rate (%)</label>
              <input id="otherRate" type="text" inputMode="decimal" value={otherRate} onChange={(e) => setOtherRate(e.target.value)} />
            </div>
          )}
        </div>
        <div className="field">
          <label htmlFor="cap">Federal long-term capital gains rate</label>
          <select id="cap" value={capRate} onChange={(e) => setCapRate(e.target.value)}>
            <option value="0.15">15%</option>
            <option value="0.20">20% (most sales of this size)</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="ord">Federal ordinary income rate on recapture</label>
          <select id="ord" value={ordRate} onChange={(e) => setOrdRate(e.target.value)}>
            <option value="0.32">32%</option>
            <option value="0.35">35%</option>
            <option value="0.37">37%</option>
          </select>
        </div>
        <label className="choice" style={{ marginBottom: 22 }}>
          <input type="checkbox" checked={niit} onChange={(e) => setNiit(e.target.checked)} />
          <span>Include the 3.8% Net Investment Income Tax (often does not apply to owners who actively work in the business)</span>
        </label>
        <div className="field">
          <label htmlFor="deferred">Share of price paid later through a seller note or earnout (%)</label>
          <input id="deferred" type="text" inputMode="decimal" value={deferred} onChange={(e) => setDeferred(e.target.value)} />
        </div>
      </div>
      <div className="card" style={{ position: "sticky", top: 90 }}>
        <h3>What you might keep</h3>
        <table>
          <tbody>
            <tr><td>Sale price</td><td>{fmt(toNum(price))}</td></tr>
            <tr><td>Fees</td><td>-{fmt(r.fees)}</td></tr>
            <tr><td>Debt paid off</td><td>-{fmt(toNum(debt))}</td></tr>
            <tr><td>Federal tax</td><td>-{fmt(r.federalTax)}</td></tr>
            <tr><td>State tax</td><td>-{fmt(r.stateTax)}</td></tr>
            <tr><th>Net proceeds</th><th>{fmt(r.netProceeds)}</th></tr>
            <tr><td>Cash at closing</td><td>{fmt(r.cashAtClose)}</td></tr>
            <tr><td>Paid later (note or earnout)</td><td>{fmt(r.deferred)}</td></tr>
          </tbody>
        </table>
        <p className="small muted" style={{ marginTop: 12 }}>
          Total tax about {Math.round(r.effectiveRate * 100)}% of the price. Of the gain, {fmt(r.ordinaryIncome)} is treated
          as ordinary income and {fmt(r.capitalGain)} as capital gain. Simplified: ignores installment sale timing, entity-level
          tax for C corporations, local taxes and allocation to a non-compete or consulting agreement. Ask a CPA to model your deal.
        </p>
      </div>
    </div>
  );
}
