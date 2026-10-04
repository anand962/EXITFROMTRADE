import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TRADE_LIST } from "@/lib/trades";

export const metadata: Metadata = {
  title: "Free tools for trades business owners",
  description: "Valuation calculators, exit readiness score, owner dependence test, add-back finder, after-tax proceeds and retirement gap calculators.",
};

const TOOLS = [
  { href: "/tools/exit-readiness", title: "Exit readiness score", q: "How sellable is it right now?" },
  { href: "/tools/owner-dependence", title: "Owner dependence test", q: "Would it survive without me?" },
  { href: "/tools/add-back-finder", title: "Add-back and SDE finder", q: "What is my real profit to a buyer?" },
  { href: "/tools/after-tax-proceeds", title: "After-tax proceeds", q: "What do I actually take home?" },
  { href: "/tools/retirement-gap", title: "Retirement gap", q: "Is the sale enough to retire on?" },
];

export default function ToolsIndex() {
  return (
    <div className="container section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Tools" }]} />
      <h1>Free tools</h1>
      <p className="lead narrow">Start with the valuation for your trade. Each report includes your value gap: what the business could be worth if you fix the top issues.</p>
      <div className="grid">
        {TRADE_LIST.map((t) => (
          <Link key={t.slug} href={`/${t.slug}/valuation`} className="card link trade-card">
            <p className="eyebrow">Flagship</p>
            <h3>{t.name} valuation</h3>
            <p className="small">{t.tagline}</p>
          </Link>
        ))}
      </div>
      <h2>Readiness and planning tools</h2>
      <div className="grid">
        {TOOLS.map((t) => (
          <Link key={t.href} href={t.href} className="card link">
            <h3>{t.title}</h3>
            <p className="small muted">{t.q}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
