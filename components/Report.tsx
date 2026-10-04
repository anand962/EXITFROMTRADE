"use client";

import Link from "next/link";
import { useState } from "react";
import { getState } from "@/lib/states";
import type { Answers, ReadinessComponent, Trade } from "@/lib/types";
import { templateExplanation, usd, type BaseInputs, type ValuationResult } from "@/lib/valuation";
import { Disclaimer } from "./Disclaimer";

const COMPONENT_LABELS: Record<ReadinessComponent, string> = {
  ownerDependence: "Runs without you",
  financials: "Books and financials",
  team: "Team depth",
  recurring: "Recurring revenue",
  concentration: "Customer spread",
  processes: "Systems and documentation",
};

function pct(n: number) {
  const v = Math.round(n * 100);
  return `${v > 0 ? "+" : ""}${v}%`;
}

export function Report({
  trade,
  base,
  answers,
  result: r,
  onEdit,
  onReset,
}: {
  trade: Trade;
  base: BaseInputs;
  answers: Answers;
  result: ValuationResult;
  onEdit: () => void;
  onReset: () => void;
}) {
  const [explanation, setExplanation] = useState(() => templateExplanation(trade, r));
  const [explainState, setExplainState] = useState<"idle" | "loading" | "ai" | "template" | "error">("idle");
  const state = getState(base.state);

  async function explain() {
    setExplainState("loading");
    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trade: trade.slug, base, answers }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { text: string; source: "ai" | "template" };
      setExplanation(data.text);
      setExplainState(data.source);
    } catch {
      setExplainState("error");
    }
  }

  return (
    <div>
      <p className="eyebrow">Your {trade.name} valuation report</p>
      <h2 style={{ marginTop: 0 }}>Estimated value of your {trade.noun}</h2>

      {r.value.likely > 0 ? (
        <div className="value-band">
          <div className="v">
            <div className="k">Low</div>
            <div className="n">{usd(r.value.low)}</div>
          </div>
          <div className="v likely">
            <div className="k">Likely</div>
            <div className="n">{usd(r.value.likely)}</div>
          </div>
          <div className="v">
            <div className="k">High</div>
            <div className="n">{usd(r.value.high)}</div>
          </div>
        </div>
      ) : (
        <div className="callout warn">
          We cannot put a profit-based value on the business from these figures. See the notes below.
        </div>
      )}
      <p className="small muted">
        Confidence: <strong>{r.confidence}</strong>
        {r.confidenceReasons.length > 0 && ` (${r.confidenceReasons.join(" ")})`} This is the enterprise value before
        debt, fees and taxes. See what you would keep with the{" "}
        <Link href="/tools/after-tax-proceeds">after-tax proceeds estimator</Link>.
      </p>

      <div className="stat-row" style={{ marginTop: 20 }}>
        <div className="stat">
          <div className="k">Valued on</div>
          <div className="n">{r.basis === "SDE" ? "SDE" : "Adj. EBITDA"}</div>
        </div>
        <div className="stat">
          <div className="k">{r.basis === "SDE" ? "SDE" : "Adjusted EBITDA"}</div>
          <div className="n">{usd(r.earnings)}</div>
        </div>
        <div className="stat">
          <div className="k">Multiple range</div>
          <div className="n">
            {r.multiple.low}x to {r.multiple.high}x
          </div>
        </div>
        <div className="stat">
          <div className="k">Exit readiness</div>
          <div className="n">{r.readiness.score} / 100</div>
        </div>
      </div>
      {r.notes.map((n) => (
        <p key={n} className="small muted" style={{ marginTop: 10 }}>
          {n}
        </p>
      ))}

      {r.redFlags.length > 0 && (
        <>
          <h3 style={{ marginTop: 28 }}>Things a buyer will raise</h3>
          {r.redFlags.map((f) => (
            <div key={f} className="flag">
              {f}
            </div>
          ))}
        </>
      )}

      <div className="grid two" style={{ marginTop: 28 }}>
        <div className="card">
          <h3>Adding value</h3>
          {r.topUp.length ? (
            <ul className="driver-list">
              {r.topUp.map((d) => (
                <li key={d.slug}>
                  <Link href={`/${trade.slug}/value-drivers/${d.slug}`}>{d.name}</Link>
                  <span className="pos">
                    {pct(d.adj)} · {usd(d.dollars)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Nothing is pushing your value above the typical range yet.</p>
          )}
        </div>
        <div className="card">
          <h3>Holding value back</h3>
          {r.topDown.length ? (
            <ul className="driver-list">
              {r.topDown.map((d) => (
                <li key={d.slug}>
                  <Link href={`/${trade.slug}/value-drivers/${d.slug}`}>{d.name}</Link>
                  <span className="neg">
                    {pct(d.adj)} · {usd(Math.abs(d.dollars))}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">No major drags on value from your answers.</p>
          )}
        </div>
      </div>
      <p className="small muted">
        Percentages are adjustments to the base {trade.name} multiple. Dollar figures are approximate effects at the likely
        value. {state ? `${state.name} and your market size adjust the multiple by ${pct(r.geoAdj)}.` : ""}
      </p>

      <h3 style={{ marginTop: 28 }}>Five fixes worth the most</h3>
      {r.fixes.length ? (
        <ol>
          {r.fixes.map((f) => (
            <li key={f.questionId}>
              <strong>{f.action}</strong>{" "}
              <span className="muted">
                (up to about {pct(f.gainAdj)} on the multiple
                {f.dollars > 0 ? `, roughly ${usd(f.dollars)}` : ""})
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p>Your answers are already at or near the best option on every question we ask.</p>
      )}
      {r.valueGap.gain > 0 && (
        <div className="callout">
          <strong>Your value gap.</strong> Making these fixes over the next 2 to 3 years could lift the likely value to
          about <strong>{usd(r.valueGap.likelyAfterFixes)}</strong>, roughly {usd(r.valueGap.gain)} more, before any growth
          in profit.
        </div>
      )}

      <h3 style={{ marginTop: 28 }}>Exit readiness: {r.readiness.score} out of 100</h3>
      <p className="small muted">How sellable the business is today, separate from what it is worth.</p>
      {(Object.keys(COMPONENT_LABELS) as ReadinessComponent[]).map((k) => (
        <div key={k} className="comp-row">
          <span>{COMPONENT_LABELS[k]}</span>
          <div className="meter">
            <div style={{ width: `${r.readiness.components[k]}%` }} />
          </div>
          <strong>{r.readiness.components[k]}</strong>
        </div>
      ))}

      <div className="card" style={{ marginTop: 28 }}>
        <h3>In plain English</h3>
        <p className="explain">{explanation}</p>
        <div className="btn-row no-print">
          {(explainState === "idle" || explainState === "loading" || explainState === "error") && (
            <button className="btn secondary" onClick={explain} disabled={explainState === "loading"}>
              {explainState === "loading" ? "Writing your explanation..." : "Explain my result in more detail"}
            </button>
          )}
          {explainState === "template" && <span className="small muted">Detailed explanations are not switched on yet.</span>}
          {explainState === "error" && <span className="small muted">Could not load a detailed explanation. Try again later.</span>}
        </div>
        <p className="small muted" style={{ marginTop: 10, marginBottom: 0 }}>
          Explanations describe the numbers above. They never change them.
        </p>
      </div>

      <LeadForm trade={trade.slug} state={base.state} result={r} />

      <div className="btn-row no-print" style={{ marginTop: 28 }}>
        <button className="btn secondary" onClick={onEdit}>
          Change my answers
        </button>
        <button className="btn secondary" onClick={() => window.print()}>
          Print or save as PDF
        </button>
        <button className="btn secondary" onClick={onReset}>
          Start over
        </button>
      </div>

      <h3 style={{ marginTop: 32 }}>Where to go next</h3>
      <ul>
        <li>
          <Link href="/guides/getting-ready-to-sell">Getting your business ready to sell in 2 to 3 years</Link>
        </li>
        <li>
          <Link href={`/${trade.slug}/buyers`}>Who buys {trade.name.toLowerCase()} businesses</Link>
        </li>
        <li>
          <Link href="/tools/retirement-gap">Is the sale enough to retire on?</Link>
        </li>
        {state && (
          <li>
            <Link href={`/${trade.slug}/${state.slug}`}>
              Selling a {trade.noun} in {state.name}
            </Link>
          </li>
        )}
      </ul>
      <Disclaimer />
    </div>
  );
}

function LeadForm({ trade, state, result }: { trade: string; state: string; result: ValuationResult }) {
  const [email, setEmail] = useState("");
  const [timeline, setTimeline] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          timeline,
          consent,
          trade,
          state,
          summary: {
            low: result.value.low,
            likely: result.value.likely,
            high: result.value.high,
            basis: result.basis,
            earnings: result.earnings,
            readiness: result.readiness.score,
          },
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="callout info no-print" style={{ marginTop: 28 }}>
        Thanks. We will email your report and a short plan for your top fixes.
      </div>
    );
  }

  return (
    <form className="card no-print" style={{ marginTop: 28 }} onSubmit={submit}>
      <h3>Email me this report</h3>
      <p className="small muted">
        Optional. Your result above is already yours. We will send a copy and occasional guides for {trade} owners. No
        broker calls unless you ask for them.
      </p>
      <div className="field">
        <label htmlFor="lead-email">Email</label>
        <input id="lead-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="lead-timeline">When are you thinking of selling or retiring?</label>
        <select id="lead-timeline" value={timeline} onChange={(e) => setTimeline(e.target.value)}>
          <option value="">Prefer not to say</option>
          <option value="lt1">Within a year</option>
          <option value="1to3">In 1 to 3 years</option>
          <option value="3to5">In 3 to 5 years</option>
          <option value="curious">Just curious for now</option>
        </select>
      </div>
      <label className="choice" style={{ maxWidth: 640, marginBottom: 16 }}>
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
        <span className="small">I agree to receive this report and related emails. I can unsubscribe at any time.</span>
      </label>
      <button className="btn" type="submit" disabled={status === "sending" || !consent}>
        {status === "sending" ? "Sending..." : "Email my report"}
      </button>
      {status === "error" && <p className="small" style={{ color: "var(--bad)" }}>Something went wrong. Please try again.</p>}
    </form>
  );
}
