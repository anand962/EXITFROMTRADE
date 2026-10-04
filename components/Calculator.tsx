"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { METRO_OPTIONS, STATES } from "@/lib/states";
import { getTrade } from "@/lib/trades";
import type { Answers, Question, TradeSlug } from "@/lib/types";
import { activeFollowUps, computeValuation, type BaseInputs } from "@/lib/valuation";
import { Report } from "./Report";

type BaseForm = {
  rev1: string;
  rev2: string;
  rev3: string;
  netProfit: string;
  ownerPay: string;
  addBacks: string;
  state: string;
  metro: BaseInputs["metro"] | "";
  years: string;
  employees: string;
};

const EMPTY: BaseForm = {
  rev1: "",
  rev2: "",
  rev3: "",
  netProfit: "",
  ownerPay: "",
  addBacks: "",
  state: "",
  metro: "",
  years: "",
  employees: "",
};

const STEPS = ["Your numbers", "How you operate", "A few follow-ups", "Your report"];

export function parseMoney(s: string): number {
  const cleaned = s.replace(/[$,\s]/g, "");
  if (cleaned === "" || cleaned === "-") return NaN;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : NaN;
}

function toBase(f: BaseForm): BaseInputs {
  const num = (s: string) => {
    const n = parseMoney(s);
    return Number.isNaN(n) ? 0 : n;
  };
  return {
    revenue: [num(f.rev1), num(f.rev2), num(f.rev3)],
    netProfit: num(f.netProfit),
    ownerPay: num(f.ownerPay),
    addBacks: num(f.addBacks),
    state: f.state || "other",
    metro: (f.metro || "mid") as BaseInputs["metro"],
    yearsInBusiness: num(f.years),
    employees: num(f.employees),
  };
}

export function Calculator({ tradeSlug }: { tradeSlug: TradeSlug }) {
  const trade = getTrade(tradeSlug)!;
  const stateParam = useSearchParams().get("state");
  const storageKey = `rft-calc-${tradeSlug}`;

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<BaseForm>(EMPTY);
  const [answers, setAnswers] = useState<Answers>({});
  const [errors, setErrors] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Restore an unfinished calculation (per-browser convenience only).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const saved = JSON.parse(raw) as { form: BaseForm; answers: Answers };
        setForm({ ...EMPTY, ...saved.form });
        setAnswers(saved.answers ?? {});
      }
    } catch {
      /* storage unavailable */
    }
    if (stateParam && STATES.some((s) => s.slug === stateParam)) setForm((f) => ({ ...f, state: stateParam }));
    setLoaded(true);
  }, [storageKey, stateParam]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ form, answers }));
    } catch {
      /* storage unavailable */
    }
  }, [form, answers, loaded, storageKey]);

  const base = useMemo(() => toBase(form), [form]);
  const followUps = useMemo(() => activeFollowUps(trade, answers, base), [trade, answers, base]);
  const result = useMemo(() => (step === 3 ? computeValuation(trade, base, answers) : null), [step, trade, base, answers]);

  const set = (k: keyof BaseForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  function validateBase(): string[] {
    const errs: string[] = [];
    if (!(parseMoney(form.rev3) > 0)) errs.push("Enter last year's revenue.");
    if (Number.isNaN(parseMoney(form.netProfit))) errs.push("Enter last year's net profit (it can be negative).");
    if (Number.isNaN(parseMoney(form.ownerPay)) || parseMoney(form.ownerPay) < 0) errs.push("Enter what the business pays you.");
    if (!form.state) errs.push("Choose your state.");
    if (!form.metro) errs.push("Choose your market size.");
    if (!(parseMoney(form.years) >= 0)) errs.push("Enter how many years you have been in business.");
    return errs;
  }

  function go(next: number) {
    if (step === 0 && next > 0) {
      const errs = validateBase();
      setErrors(errs);
      if (errs.length) return;
    }
    if (next === 2 && followUps.length === 0) next = 3;
    setErrors([]);
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reset() {
    setForm(EMPTY);
    setAnswers({});
    setStep(0);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      /* storage unavailable */
    }
  }

  const answeredB = trade.questions.filter((q) => answers[q.id] !== undefined).length;

  return (
    <div>
      <ol className="steps no-print" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s} className={i === step ? "active" : i < step ? "done" : ""}>
            {i + 1}. {s}
          </li>
        ))}
      </ol>

      {errors.length > 0 && (
        <div className="flag" role="alert">
          {errors.map((e) => (
            <div key={e}>{e}</div>
          ))}
        </div>
      )}

      {step === 0 && (
        <section>
          <h2 style={{ marginTop: 0 }}>Start with your numbers</h2>
          <p className="muted">Rough figures are fine. Use your tax returns or year-end P&amp;L if you have them handy.</p>

          <div className="field">
            <span className="label">Revenue for the last three full years</span>
            <p className="why">Buyers look at the trend, not just last year.</p>
            <div className="row3">
              {(
                [
                  ["rev1", "3 years ago"],
                  ["rev2", "2 years ago"],
                  ["rev3", "Last year"],
                ] as const
              ).map(([k, label]) => (
                <label key={k}>
                  <span className="sub">{label}</span>
                  <span className="money">
                    <input inputMode="numeric" type="text" value={form[k]} onChange={set(k)} placeholder="2,400,000" />
                  </span>
                </label>
              ))}
            </div>
          </div>

          <MoneyField label="Net profit last year, before income tax" why="From your P&L or tax return. It can be negative." value={form.netProfit} onChange={set("netProfit")} placeholder="180,000" />
          <MoneyField label="What the business paid you last year" why="Your salary, distributions and benefits. If two owners work in the business, include both." value={form.ownerPay} onChange={set("ownerPay")} placeholder="150,000" />
          <MoneyField
            label="Add-backs (optional)"
            why="Personal or one-off costs run through the business, not counting your pay above."
            value={form.addBacks}
            onChange={set("addBacks")}
            placeholder="40,000"
            extra={
              <a href="/tools/add-back-finder" target="_blank" rel="noreferrer" className="small">
                Not sure? Use the add-back finder
              </a>
            }
          />

          <div className="field">
            <label htmlFor="state">Which state is the business in?</label>
            <p className="why">Licensing transfer, buyer demand and taxes vary by state.</p>
            <select id="state" value={form.state} onChange={set("state")}>
              <option value="">Choose a state</option>
              {STATES.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
              <option value="other">Another state</option>
            </select>
          </div>

          <div className="field">
            <span className="label">What kind of market do you serve?</span>
            <p className="why">More buyers are active in larger metro areas.</p>
            <div className="choices" role="radiogroup">
              {METRO_OPTIONS.map((m) => (
                <label key={m.value} className={`choice ${form.metro === m.value ? "selected" : ""}`}>
                  <input type="radio" name="metro" checked={form.metro === m.value} onChange={() => setForm((f) => ({ ...f, metro: m.value }))} />
                  <span>{m.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="row3" style={{ maxWidth: 520 }}>
            <div className="field">
              <label htmlFor="years">Years in business</label>
              <input id="years" inputMode="numeric" type="text" value={form.years} onChange={set("years")} placeholder="22" />
            </div>
            <div className="field">
              <label htmlFor="employees">Employees (not counting you)</label>
              <input id="employees" inputMode="numeric" type="text" value={form.employees} onChange={set("employees")} placeholder="14" />
            </div>
          </div>

          <div className="btn-row">
            <button className="btn" onClick={() => go(1)}>
              Next: how you operate
            </button>
          </div>
        </section>
      )}

      {step === 1 && (
        <section>
          <h2 style={{ marginTop: 0 }}>How your {trade.name.toLowerCase()} business runs</h2>
          <p className="tier-note">
            These questions are specific to {trade.ownerNoun}. Each one feeds a value driver buyers in your trade look at.
            Answered {answeredB} of {trade.questions.length}.
          </p>
          <div className="progress" aria-hidden>
            <div style={{ width: `${(answeredB / trade.questions.length) * 100}%` }} />
          </div>
          {trade.questions.map((q) => (
            <QuestionField key={q.id} q={q} value={answers[q.id]} onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))} />
          ))}
          <div className="btn-row">
            <button className="btn secondary" onClick={() => go(0)}>
              Back
            </button>
            <button className="btn" onClick={() => go(2)}>
              {followUps.length ? "Next: a few follow-ups" : "See my report"}
            </button>
            {answeredB < trade.questions.length && (
              <span className="small muted">You can skip questions, but your result will be less certain.</span>
            )}
          </div>
        </section>
      )}

      {step === 2 && (
        <section>
          <h2 style={{ marginTop: 0 }}>A few follow-up questions</h2>
          <p className="tier-note">
            Based on your answers, these {followUps.length} questions matter most for your value. We only ask them when
            they apply.
          </p>
          {followUps.map((q) => (
            <QuestionField key={q.id} q={q} value={answers[q.id]} onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))} showTrigger />
          ))}
          <div className="btn-row">
            <button className="btn secondary" onClick={() => go(1)}>
              Back
            </button>
            <button className="btn" onClick={() => go(3)}>
              See my report
            </button>
          </div>
        </section>
      )}

      {step === 3 && result && (
        <Report
          trade={trade}
          base={base}
          answers={answers}
          result={result}
          onEdit={() => go(1)}
          onReset={reset}
        />
      )}
    </div>
  );
}

function MoneyField(props: {
  label: string;
  why: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  extra?: React.ReactNode;
}) {
  const id = props.label.replace(/\W+/g, "-").toLowerCase();
  return (
    <div className="field">
      <label htmlFor={id}>{props.label}</label>
      <p className="why">{props.why}</p>
      <span className="money" style={{ display: "block" }}>
        <input id={id} inputMode="numeric" type="text" value={props.value} onChange={props.onChange} placeholder={props.placeholder} />
      </span>
      {props.extra}
    </div>
  );
}

export function QuestionField({
  q,
  value,
  onChange,
  showTrigger = false,
}: {
  q: Question;
  value: string | number | undefined;
  onChange: (v: string) => void;
  showTrigger?: boolean;
}) {
  return (
    <fieldset className="field" style={{ border: 0, padding: 0, margin: "0 0 26px" }}>
      <legend className="label" style={{ padding: 0 }}>
        {q.text}
      </legend>
      <p className="why">
        Why we ask: {q.why}
        {showTrigger && q.trigger ? ` (Asked because: ${q.trigger.toLowerCase()}.)` : ""}
      </p>
      <div className="choices" role="radiogroup">
        {q.options.map((o) => (
          <label key={o.value} className={`choice ${value === o.value ? "selected" : ""}`}>
            <input type="radio" name={q.id} checked={value === o.value} onChange={() => onChange(o.value)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
