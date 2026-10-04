import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuideList } from "@/components/GuideList";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides to selling your trades business",
  description: "How a sale works, asset vs stock sales, SDE vs EBITDA, seller financing, earnouts, due diligence, taxes and the transition period.",
};

export default function GuidesIndex() {
  return (
    <div className="container section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Selling guides" }]} />
      <h1>Selling your business, explained</h1>
      <p className="lead narrow">
        The sale process end to end, in plain English. Each guide covers what is the same for every trade, with notes for
        HVAC, plumbing and roofing where the answer changes.
      </p>
      <GuideList guides={GUIDES.filter((g) => g.category === "exit")} />
      <p style={{ marginTop: 32 }}>
        Planning life after the sale? See the <Link href="/retirement">retirement guides</Link>.
      </p>
    </div>
  );
}
