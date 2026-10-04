import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Disclaimer } from "@/components/Disclaimer";
import { RetirementGap } from "@/components/tools/RetirementGap";

export const metadata: Metadata = {
  title: "Retirement gap calculator",
  description: "Check whether your sale proceeds, savings and Social Security cover the retirement you want.",
};

export default function Page() {
  return (
    <div className="container section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/tools", label: "Tools" }, { label: "Retirement gap calculator" }]} />
      <h1>Retirement gap: is the sale enough to retire on?</h1>
      <p className="lead narrow">Check whether your expected proceeds, savings and Social Security can support the monthly spending you want.</p>
      <RetirementGap />
      <Disclaimer compact />
    </div>
  );
}
