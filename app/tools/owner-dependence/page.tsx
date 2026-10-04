import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Disclaimer } from "@/components/Disclaimer";
import { OwnerDependence } from "@/components/tools/OwnerDependence";

export const metadata: Metadata = {
  title: "Owner dependence test",
  description: "Ten questions that show how much your business depends on you, and where to start handing things off.",
};

export default function Page() {
  return (
    <div className="container section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/tools", label: "Tools" }, { label: "Owner dependence test" }]} />
      <h1>Owner dependence test: would it survive without you?</h1>
      <p className="lead narrow">Ten yes or no questions. The more the business depends on you, the less a buyer will pay and the longer they will want you to stay.</p>
      <OwnerDependence />
      <Disclaimer compact />
    </div>
  );
}
