import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Disclaimer } from "@/components/Disclaimer";
import { TRADE_LIST, getDriver, getTrade } from "@/lib/trades";

type Props = { params: Promise<{ trade: string; driver: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return TRADE_LIST.flatMap((t) => t.drivers.map((d) => ({ trade: t.slug, driver: d.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const trade = getTrade(p.trade);
  const driver = trade && getDriver(trade, p.driver);
  if (!trade || !driver) return {};
  return {
    title: `${driver.name}: how it affects the value of a ${trade.noun}`,
    description: driver.summary,
  };
}

export default async function DriverPage({ params }: Props) {
  const p = await params;
  const trade = getTrade(p.trade);
  const driver = trade && getDriver(trade, p.driver);
  if (!trade || !driver) notFound();
  const questions = [...trade.questions, ...trade.followUps].filter((q) => q.driver === driver.slug);
  const others = trade.drivers.filter((d) => d.slug !== driver.slug);

  return (
    <div className="container narrow section">
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: `/${trade.slug}`, label: trade.name },
          { label: driver.name },
        ]}
      />
      <p className="eyebrow">{trade.name} value driver</p>
      <h1>{driver.name}</h1>
      <p className="lead">{driver.summary}</p>

      <h2>Why buyers care</h2>
      <p>{driver.whyBuyersCare}</p>

      <div className="callout">
        <strong>Effect on value.</strong> {driver.impact} These are our working estimates, not market data. See{" "}
        <Link href="/methodology">how we calculate</Link>.
      </div>

      <h2>What good looks like</h2>
      <ul>
        {driver.goodLooksLike.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h2>How to improve it</h2>
      <ol>
        {driver.howToImprove.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>

      <h2>How different buyers see it</h2>
      <p>{driver.buyerNotes}</p>

      {questions.length > 0 && (
        <>
          <h2>What our calculator asks</h2>
          <ul>
            {questions.map((q) => (
              <li key={q.id}>
                {q.text}
                {q.trigger && <span className="muted small"> (only asked when: {q.trigger.toLowerCase()})</span>}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="btn-row" style={{ margin: "28px 0" }}>
        <Link className="btn" href={`/${trade.slug}/valuation`}>
          See how this affects your value
        </Link>
      </div>

      <h3>Other {trade.name} value drivers</h3>
      <ul>
        {others.map((d) => (
          <li key={d.slug}>
            <Link href={`/${trade.slug}/value-drivers/${d.slug}`}>{d.name}</Link>
          </li>
        ))}
      </ul>
      <Disclaimer compact />
    </div>
  );
}
