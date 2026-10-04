import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Disclaimer } from "@/components/Disclaimer";
import { AfterTax } from "@/components/tools/AfterTax";

export const metadata: Metadata = {
  title: "After-tax proceeds estimator",
  description: "Estimate fees, federal and state taxes, and how much of your sale price arrives as cash at closing.",
};

export default function Page() {
  return (
    <div className="container section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/tools", label: "Tools" }, { label: "After-tax proceeds estimator" }]} />
      <h1>After-tax proceeds: what will you actually take home?</h1>
      <p className="lead narrow">The headline price is not what you keep. Estimate fees, taxes and debt, and how much arrives at closing versus later.</p>
      <AfterTax />
      <Disclaimer compact />
    </div>
  );
}
