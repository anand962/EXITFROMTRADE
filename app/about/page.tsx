import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = { title: "About", description: "Why RetireFromTrades exists and how we stay on the owner's side." };

export default function About() {
  return (
    <div className="container narrow section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "About" }]} />
      <h1>About RetireFromTrades</h1>
      <p className="lead">
        Thousands of HVAC, plumbing and roofing owners will sell or hand over their businesses in the next decade. Most
        have no exit plan and no idea what the business is worth until a buyer calls.
      </p>
      <p>
        Most of the valuation tools out there are generic small-business calculators, or lead forms for brokers who want
        your listing. We built RetireFromTrades to be different: questions written for your trade, rules we publish, and
        results you get without handing over your phone number.
      </p>
      <h2>How we stay on your side</h2>
      <ul>
        <li>Your result is shown on screen, free, with no sign-up.</li>
        <li>We publish <Link href="/methodology">exactly how we calculate</Link>, including where our numbers are estimates.</li>
        <li>We do not list businesses for sale or take listings.</li>
        <li>If we ever earn a fee for an introduction, we will say so before making it.</li>
      </ul>
      <h2>Who it is for</h2>
      <p>
        Owners of US HVAC, plumbing and roofing companies, roughly $1M to $15M in revenue, who are still central to the
        business and starting to think about selling, retiring or passing it on.
      </p>
      <p>
        <Link className="btn" href="/">Find out what your business is worth</Link>
      </p>
    </div>
  );
}
