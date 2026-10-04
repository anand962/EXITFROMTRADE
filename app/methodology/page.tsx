import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Disclaimer } from "@/components/Disclaimer";
import { METRO_OPTIONS, STATES } from "@/lib/states";
import { TRADE_LIST } from "@/lib/trades";
import { READINESS_WEIGHTS } from "@/lib/types";
import { LIMITS } from "@/lib/valuation";

export const metadata: Metadata = {
  title: "How we calculate value",
  description: "The rules behind the RetireFromTrades valuation calculators: earnings base, multiples, driver adjustments, geography, confidence and readiness.",
};

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const pct = (n: number) => `${n > 0 ? "+" : ""}${Math.round(n * 100)}%`;

export default function Methodology() {
  return (
    <div className="container narrow section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "How we calculate" }]} />
      <h1>How we calculate value</h1>
      <p className="lead">
        Every number in our reports comes from the fixed rules on this page. The same answers always give the same
        result. AI is only used to explain a result in plain English and is never allowed to change it.
      </p>

      <div className="callout warn">
        <strong>Status: Phase 1 working estimates.</strong> The multiples and adjustments below are illustrative
        estimates based on ranges commonly discussed for home services deals. They have not yet been calibrated against
        a licensed comparable-transactions database. Treat results as a starting point for a conversation with a
        qualified advisor, not as an appraisal.
      </div>

      <h2>1. The earnings base</h2>
      <p>
        <strong>Seller&apos;s Discretionary Earnings (SDE)</strong> = net profit before income tax + owner pay and benefits +
        add-backs.
      </p>
      <p>
        <strong>Adjusted EBITDA</strong> = SDE minus a market salary for a general manager to replace the owner (raised by 25%
        for businesses over {money(LIMITS.largeBandRevenue)} in revenue).
      </p>
      <p>
        We value on adjusted EBITDA when last year&apos;s revenue is {money(LIMITS.ebitdaRevenueThreshold)} or more, or adjusted
        EBITDA is {money(LIMITS.ebitdaEarningsThreshold)} or more. Otherwise we value on SDE, because the likely buyer
        would step into the owner&apos;s role.
      </p>

      <h2>2. Base multiples (estimates)</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Trade</th>
              <th>SDE basis (under $5M revenue)</th>
              <th>EBITDA, $5M to $10M</th>
              <th>EBITDA, $10M+</th>
              <th>Manager salary used</th>
            </tr>
          </thead>
          <tbody>
            {TRADE_LIST.map((t) => (
              <tr key={t.slug}>
                <td>{t.name}</td>
                <td>{t.multiples.sde.low}x / {t.multiples.sde.mid}x / {t.multiples.sde.high}x</td>
                <td>{t.multiples.ebitdaMid.low}x / {t.multiples.ebitdaMid.mid}x / {t.multiples.ebitdaMid.high}x</td>
                <td>{t.multiples.ebitdaLarge.low}x / {t.multiples.ebitdaLarge.mid}x / {t.multiples.ebitdaLarge.high}x</td>
                <td>{money(t.managerSalary)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted">Shown as low / mid / high.</p>

      <h2>3. Driver adjustments</h2>
      <p>
        Each answer carries a percentage adjustment to the multiple, linked to one value driver. Adjustments are added up
        per driver, then capped: all positive adjustments together cannot exceed {pct(LIMITS.maxUpAdj)}, and all negative
        adjustments together cannot go below {pct(LIMITS.maxDownAdj)}. This keeps results realistic and stops one issue being
        counted twice.
      </p>
      <p>
        Revenue trend (three-year compound growth) and years in business feed the &quot;revenue trend and track record&quot;
        driver: from -10% for falling revenue to +6% for 10%+ annual growth, and from -6% for under 5 years in business to
        +2% for 20+ years.
      </p>
      <p>
        The calculator asks up to {LIMITS.maxFollowUps} follow-up questions, and only when a trigger applies, such as one
        customer being over 20% of revenue or the owner being the only license holder. You can see each driver&apos;s
        questions and estimated effect on its own page, for example{" "}
        <Link href="/hvac/value-drivers/maintenance-agreements">HVAC maintenance agreements</Link>.
      </p>

      <h2>4. Geography</h2>
      <p>
        A state adjustment (by trade) and a metro size adjustment are added together and capped at ±
        {Math.round(LIMITS.maxGeoAdj * 100)}%. They reflect our estimate of buyer density and demand.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>State</th>
              {TRADE_LIST.map((t) => (
                <th key={t.slug}>{t.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {STATES.map((s) => (
              <tr key={s.slug}>
                <td>{s.name}</td>
                {TRADE_LIST.map((t) => (
                  <td key={t.slug}>{pct(s.geoAdj[t.slug])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Metro size: {METRO_OPTIONS.map((m) => `${m.label} ${pct(m.adj)}`).join("; ")}. Other states receive no state
        adjustment yet.
      </p>

      <h2>5. The range and confidence</h2>
      <p>
        Low, likely and high values are the earnings base times the adjusted low, mid and high multiples. Confidence is
        high when all questions are answered with certainty and the books are more than tax-only; each gap lowers it. At
        medium confidence the range is widened by 4% each way, and at low confidence by 8%.
      </p>
      <p>
        The report shows the top three drivers adding and subtracting value, and the five answers with the most room to
        improve. The &quot;value gap&quot; re-runs the same rules as if those five fixes were made, with the same caps.
      </p>

      <h2>6. Exit readiness score</h2>
      <p>A separate 0 to 100 score for how sellable the business is today, from the same answers:</p>
      <ul>
        {Object.entries(READINESS_WEIGHTS).map(([k, w]) => (
          <li key={k}>
            {
              {
                ownerDependence: "Runs without the owner",
                financials: "Books and financials",
                team: "Team depth",
                recurring: "Recurring revenue",
                concentration: "Customer spread",
                processes: "Systems and documentation",
              }[k]
            }
            : {w} points
          </li>
        ))}
      </ul>

      <h2>7. What AI does and does not do</h2>
      <ul>
        <li>It may explain a finished result in plain English, using only the numbers the rules produced.</li>
        <li>It never sets, changes or second-guesses a value, multiple or score.</li>
        <li>It does not give legal, tax, investment or appraisal advice.</li>
      </ul>
      <p>
        Follow-up questions are chosen by published trigger rules, not by AI, so every owner with the same answers sees the
        same questions.
      </p>
      <Disclaimer />
    </div>
  );
}
