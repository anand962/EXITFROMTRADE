import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Disclaimer } from "@/components/Disclaimer";
import { AddBackFinder } from "@/components/tools/AddBackFinder";

export const metadata: Metadata = {
  title: "Add-back and SDE finder",
  description: "Find the personal and one-off costs a buyer would add back, and see your Seller's Discretionary Earnings.",
};

export default function Page() {
  return (
    <div className="container section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/tools", label: "Tools" }, { label: "Add-back and SDE finder" }]} />
      <h1>Add-back finder: what is your real profit to a buyer?</h1>
      <p className="lead narrow">Buyers price your business on Seller&apos;s Discretionary Earnings: profit plus your pay plus costs a new owner would not have. Most owners under-count their add-backs.</p>
      <AddBackFinder />
      <Disclaimer compact />
    </div>
  );
}
