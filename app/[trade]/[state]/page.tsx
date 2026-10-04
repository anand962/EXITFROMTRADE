import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Disclaimer } from "@/components/Disclaimer";
import { STATES, getState } from "@/lib/states";
import { TRADE_LIST, getTrade } from "@/lib/trades";

type Props = { params: Promise<{ trade: string; state: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return TRADE_LIST.flatMap((t) => STATES.map((s) => ({ trade: t.slug, state: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const trade = getTrade(p.trade);
  const state = getState(p.state);
  if (!trade || !state) return {};
  return {
    title: `Selling a ${trade.noun} in ${state.name}`,
    description: `Licensing transfer, buyer demand and taxes for ${trade.ownerNoun} selling or retiring in ${state.name}.`,
  };
}

function pct(n: number) {
  const v = Math.round(n * 100);
  return v === 0 ? "no adjustment" : `${v > 0 ? "+" : ""}${v}%`;
}

export default async function StatePage({ params }: Props) {
  const p = await params;
  const trade = getTrade(p.trade);
  const state = getState(p.state);
  if (!trade || !state) notFound();
  const t = trade.slug;

  return (
    <div className="container narrow section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: `/${t}`, label: trade.name }, { label: state.name }]} />
      <p className="eyebrow">{trade.name} · {state.name}</p>
      <h1>Selling a {trade.noun} in {state.name}</h1>
      <p className="lead">{state.demand}</p>

      <h2>Local demand for {trade.name.toLowerCase()}</h2>
      <p>{state.tradeNotes[t]}</p>

      <h2>Licensing: will it transfer?</h2>
      <p>{state.licensing[t]}</p>
      <div className="callout warn">
        Licensing rules change and many cities add their own. Confirm with the state board and your local permitting
        office before you rely on this, and ideally before you sign a Letter of Intent.
      </div>

      <h2>Taxes on a sale in {state.name}</h2>
      <p>{state.taxNote}</p>
      <p>
        Our <Link href="/tools/after-tax-proceeds">after-tax proceeds estimator</Link> uses an approximate state rate of{" "}
        {(state.incomeTaxRate * 100).toFixed(state.incomeTaxRate * 100 % 1 === 0 ? 0 : 2)}% for {state.name}.
      </p>

      <h2>How {state.name} affects our valuation</h2>
      <p>
        Our {trade.name} calculator applies a state adjustment of <strong>{pct(state.geoAdj[t])}</strong> to the multiple
        for {state.name}, plus a separate adjustment for metro size. This reflects our estimate of buyer density and
        demand, not a measured market figure.
      </p>

      <div className="btn-row" style={{ margin: "28px 0" }}>
        <Link className="btn" href={`/${t}/valuation?state=${state.slug}`}>
          Value my {state.abbr} {trade.name.toLowerCase()} business
        </Link>
      </div>

      <h3>{trade.name} in other states</h3>
      <p>
        {STATES.filter((s) => s.slug !== state.slug).map((s, i) => (
          <span key={s.slug}>
            {i > 0 && " · "}
            <Link href={`/${t}/${s.slug}`}>{s.name}</Link>
          </span>
        ))}
      </p>
      <Disclaimer compact />
    </div>
  );
}
