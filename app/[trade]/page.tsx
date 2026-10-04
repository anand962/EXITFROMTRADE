import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Disclaimer } from "@/components/Disclaimer";
import { commonDrivers } from "@/lib/common";
import { GUIDES } from "@/lib/guides";
import { STATES } from "@/lib/states";
import { TRADE_LIST, getTrade } from "@/lib/trades";

type Props = { params: Promise<{ trade: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return TRADE_LIST.map((t) => ({ trade: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trade = getTrade((await params).trade);
  if (!trade) return {};
  return {
    title: `Sell or retire from your ${trade.noun}`,
    description: `${trade.tagline} Valuation calculator, value drivers, buyers and state guides for ${trade.ownerNoun}.`,
  };
}

export default async function TradeHub({ params }: Props) {
  const trade = getTrade((await params).trade);
  if (!trade) notFound();
  const shared = new Set(commonDrivers.map((d) => d.slug));
  const tradeDrivers = trade.drivers.filter((d) => !shared.has(d.slug));
  const sharedDrivers = trade.drivers.filter((d) => shared.has(d.slug));

  return (
    <>
      <section className="hero">
        <div className="container">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: trade.name }]} />
          <p className="eyebrow">{trade.name} owners</p>
          <h1>{trade.tagline}</h1>
          <p className="lead">{trade.intro}</p>
          <div className="btn-row" style={{ marginTop: 20 }}>
            <Link className="btn" href={`/${trade.slug}/valuation`}>
              Start the {trade.name} valuation
            </Link>
            <Link className="btn secondary" href="/tools/exit-readiness">
              Check exit readiness
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 style={{ marginTop: 0 }}>What buyers pay more for in {trade.name.toLowerCase()}</h2>
          <p className="muted">These are the drivers our {trade.name} calculator asks about. Each page explains why buyers care and how to improve it.</p>
          <div className="grid">
            {tradeDrivers.map((d) => (
              <Link key={d.slug} className="card link" href={`/${trade.slug}/value-drivers/${d.slug}`}>
                <h3>{d.name}</h3>
                <p className="small">{d.summary}</p>
              </Link>
            ))}
          </div>
          <h3 style={{ marginTop: 32 }}>Drivers that matter in every trade</h3>
          <ul>
            {sharedDrivers.map((d) => (
              <li key={d.slug}>
                <Link href={`/${trade.slug}/value-drivers/${d.slug}`}>{d.name}</Link>: {d.summary}
              </li>
            ))}
          </ul>

          <h2>Who buys {trade.name.toLowerCase()} businesses</h2>
          <ul>
            {trade.marketNotes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <p>
            <Link href={`/${trade.slug}/buyers`}>See the {trade.name} buyer landscape →</Link>
          </p>

          <h2>{trade.name} by state</h2>
          <p className="muted">Licensing transfer, buyer demand and taxes for {trade.ownerNoun} in our launch states.</p>
          <div className="grid">
            {STATES.map((s) => (
              <Link key={s.slug} className="card link" href={`/${trade.slug}/${s.slug}`}>
                <h3 style={{ marginBottom: 4 }}>{s.name}</h3>
                <p className="small muted" style={{ margin: 0 }}>Selling a {trade.noun} in {s.abbr}</p>
              </Link>
            ))}
          </div>

          <h2>Guides for {trade.ownerNoun}</h2>
          <div className="grid">
            {GUIDES.map((g) => (
              <Link key={g.slug} className="card link" href={`/guides/${g.slug}`}>
                <p className="eyebrow">{g.category === "exit" ? "Selling" : "Retirement"}</p>
                <h3>{g.title}</h3>
              </Link>
            ))}
          </div>
          <Disclaimer />
        </div>
      </section>
    </>
  );
}
