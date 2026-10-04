"use client";

import Link from "next/link";
import { useState } from "react";
import { TRADE_LIST, getTrade } from "@/lib/trades";
import type { Answers, ReadinessComponent, TradeSlug } from "@/lib/types";
import { computeReadiness } from "@/lib/valuation";
import { QuestionField } from "../Calculator";

const LABELS: Record<ReadinessComponent, string> = {
  ownerDependence: "Runs without you",
  financials: "Books and financials",
  team: "Team depth",
  recurring: "Recurring revenue",
  concentration: "Customer spread",
  processes: "Systems and documentation",
};

export function ExitReadiness() {
  const [slug, setSlug] = useState<TradeSlug | "">("");
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);
  const trade = slug ? getTrade(slug) : undefined;
  const result = trade && done ? computeReadiness(trade, answers) : null;

  return (
    <div>
      <div className="field">
        <span className="label">Which trade are you in?</span>
        <div className="choices">
          {TRADE_LIST.map((t) => (
            <label key={t.slug} className={`choice ${slug === t.slug ? "selected" : ""}`}>
              <input type="radio" name="trade" checked={slug === t.slug} onChange={() => { setSlug(t.slug); setAnswers({}); setDone(false); }} />
              <span>{t.name}</span>
            </label>
          ))}
        </div>
      </div>

      {trade && !done && (
        <>
          {trade.questions
            .filter((q) => q.options.some((o) => o.readiness))
            .map((q) => (
              <QuestionField key={q.id} q={q} value={answers[q.id]} onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))} />
            ))}
          <button className="btn" onClick={() => setDone(true)}>See my readiness score</button>
        </>
      )}

      {trade && result && (
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Exit readiness: {result.score} out of 100</h2>
          <p>
            {result.score >= 75
              ? "Your business looks ready to take to market. Focus on keeping results strong while you prepare."
              : result.score >= 50
                ? "Buyers would be interested, but expect questions and some of the price tied to earnouts or a longer transition. One to two years of work would help."
                : "Today the business would be hard to sell at a good price. Two to three years of focused work could change that significantly."}
          </p>
          {(Object.keys(LABELS) as ReadinessComponent[]).map((k) => (
            <div key={k} className="comp-row">
              <span>{LABELS[k]}</span>
              <div className="meter"><div style={{ width: `${result.components[k]}%` }} /></div>
              <strong>{result.components[k]}</strong>
            </div>
          ))}
          {result.redFlags.map((f) => (
            <div key={f} className="flag">{f}</div>
          ))}
          <div className="btn-row" style={{ marginTop: 16 }}>
            <Link className="btn" href={`/${trade.slug}/valuation`}>Get my full valuation</Link>
            <button className="btn secondary" onClick={() => setDone(false)}>Change answers</button>
          </div>
        </div>
      )}
    </div>
  );
}
