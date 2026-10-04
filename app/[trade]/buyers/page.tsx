import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Disclaimer } from "@/components/Disclaimer";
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
    title: `Who buys ${trade.name.toLowerCase()} businesses?`,
    description: `Private equity roll-ups, strategic acquirers, SBA-backed individuals, employees and family: what each wants from a ${trade.noun}.`,
  };
}

export default async function BuyersPage({ params }: Props) {
  const trade = getTrade((await params).trade);
  if (!trade) notFound();
  return (
    <div className="container section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: `/${trade.slug}`, label: trade.name }, { label: "Buyers" }]} />
      <p className="eyebrow">{trade.name} buyer landscape</p>
      <h1>Who buys {trade.name.toLowerCase()} businesses, and what each one wants</h1>
      <p className="lead narrow">
        The right buyer depends on your size, what you want after the sale and how much of the price you need in cash at
        closing. Here is how each type of buyer looks at a {trade.noun}.
      </p>
      <div className="table-wrap" style={{ marginTop: 24 }}>
        <table>
          <thead>
            <tr>
              <th>Buyer</th>
              <th>Typical size</th>
              <th>What they want</th>
              <th>How they pay</th>
              <th>Watch out for</th>
            </tr>
          </thead>
          <tbody>
            {trade.buyers.map((b) => (
              <tr key={b.name}>
                <td><strong>{b.name}</strong></td>
                <td>{b.typicalSize}</td>
                <td>{b.wants}</td>
                <td>{b.pays}</td>
                <td>{b.watchOut}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="narrow">
        <h2>Market notes</h2>
        <ul>
          {trade.marketNotes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <div className="callout info">
          Sizes and structures above are general patterns, not quotes. Every buyer is different, and a good M&A advisor
          can run a process that puts several buyer types in competition.
        </div>
        <p>
          Next: <Link href="/guides/seller-financing-and-earnouts">Seller financing, earnouts and rollover equity</Link> ·{" "}
          <Link href={`/${trade.slug}/valuation`}>Value your {trade.noun}</Link>
        </p>
        <Disclaimer compact />
      </div>
    </div>
  );
}
