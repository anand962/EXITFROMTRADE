import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Calculator } from "@/components/Calculator";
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
    title: `${trade.name} business valuation calculator`,
    description: `${trade.tagline} Free ${trade.name} valuation calculator with a value range, driver breakdown, exit readiness score and the fixes worth the most.`,
  };
}

export default async function ValuationPage({ params }: Props) {
  const trade = getTrade((await params).trade);
  if (!trade) notFound();
  return (
    <div className="container narrow section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: `/${trade.slug}`, label: trade.name }, { label: "Valuation" }]} />
      <h1>{trade.tagline}</h1>
      <p className="lead">
        About 10 minutes. You will get a value range, what is pushing it up or down, your exit readiness score and the
        five fixes worth the most. Your answers stay in your browser unless you choose to email the report.
      </p>
      <p className="small muted">
        The number comes from fixed, published rules, not AI. <Link href="/methodology">See how we calculate</Link>.
      </p>
      <Suspense>
        <Calculator tradeSlug={trade.slug} />
      </Suspense>
    </div>
  );
}
