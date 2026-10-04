import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Disclaimer } from "@/components/Disclaimer";
import { ExitReadiness } from "@/components/tools/ExitReadiness";

export const metadata: Metadata = {
  title: "Exit readiness score",
  description: "How sellable is your HVAC, plumbing or roofing business today? A 0 to 100 score with the areas to work on.",
};

export default function Page() {
  return (
    <div className="container section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/tools", label: "Tools" }, { label: "Exit readiness score" }]} />
      <h1>Exit readiness score</h1>
      <p className="lead narrow">How sellable is your business today? Answer the questions for your trade and get a 0 to 100 score across the six things buyers check.</p>
      <ExitReadiness />
      <Disclaimer compact />
    </div>
  );
}
