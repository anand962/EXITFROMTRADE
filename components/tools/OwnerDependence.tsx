"use client";

import { useState } from "react";
import { OWNER_DEPENDENCE_QUESTIONS, ownerDependenceScore } from "@/lib/tools";

export function OwnerDependence() {
  const [yes, setYes] = useState<Record<string, boolean>>({});
  const [answered, setAnswered] = useState<Record<string, boolean>>({});
  const all = OWNER_DEPENDENCE_QUESTIONS.every((q) => answered[q.id]);
  const r = ownerDependenceScore(yes);

  return (
    <div>
      {OWNER_DEPENDENCE_QUESTIONS.map((q) => (
        <fieldset key={q.id} className="field" style={{ border: 0, padding: 0 }}>
          <legend className="label" style={{ padding: 0 }}>{q.text}</legend>
          <div className="choices" style={{ gridTemplateColumns: "1fr 1fr", maxWidth: 360 }}>
            {[true, false].map((v) => (
              <label key={String(v)} className={`choice ${answered[q.id] && yes[q.id] === v ? "selected" : ""}`}>
                <input
                  type="radio"
                  name={q.id}
                  checked={answered[q.id] === true && yes[q.id] === v}
                  onChange={() => {
                    setYes((y) => ({ ...y, [q.id]: v }));
                    setAnswered((a) => ({ ...a, [q.id]: true }));
                  }}
                />
                <span>{v ? "Yes" : "No"}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      {all ? (
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Owner dependence: {r.band}</h2>
          <div className="meter" style={{ maxWidth: 480 }}><div style={{ width: `${r.score}%`, background: r.band === "high" ? "var(--bad)" : r.band === "moderate" ? "#b7791f" : "var(--good)" }} /></div>
          <p style={{ marginTop: 12 }}>
            Score {r.score} of 100 (higher means more dependent on you).{" "}
            {r.band === "high"
              ? "A buyer today would be buying a job, not a business. Expect a long transition, earnouts or a lower price."
              : r.band === "moderate"
                ? "The business could survive without you, but a buyer will want you around for a while. A year of handing things off would help."
                : "The business can run without you. That is one of the biggest value drivers there is."}
          </p>
          {r.fixes.length > 0 && (
            <>
              <h3>Where to start</h3>
              <ol>{r.fixes.slice(0, 5).map((f) => <li key={f}>{f}</li>)}</ol>
            </>
          )}
        </div>
      ) : (
        <p className="muted">Answer all {OWNER_DEPENDENCE_QUESTIONS.length} questions to see your result.</p>
      )}
    </div>
  );
}
