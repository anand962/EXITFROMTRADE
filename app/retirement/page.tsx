import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuideList } from "@/components/GuideList";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Retiring from your trades business",
  description: "Turning sale proceeds into retirement income, staying on vs walking away, and passing the business to family or employees.",
};

export default function RetirementIndex() {
  return (
    <div className="container section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Retirement" }]} />
      <h1>Life and money after the sale</h1>
      <p className="lead narrow">
        Selling is only half the plan. These guides help you work out whether the sale is enough, what role you want
        afterwards, and how to hand the business to family or your team.
      </p>
      <div className="callout info narrow">
        <strong>Start with the numbers:</strong> the <Link href="/tools/retirement-gap">retirement gap calculator</Link>{" "}
        shows whether your expected proceeds and savings cover your monthly spending.
      </div>
      <GuideList guides={GUIDES.filter((g) => g.category === "retirement")} />
    </div>
  );
}
