import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = { title: "Disclaimer", description: "RetireFromTrades provides educational information only." };

export default function DisclaimerPage() {
  return (
    <div className="container narrow section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Disclaimer" }]} />
      <h1>Disclaimer</h1>
      <p>
        RetireFromTrades provides general educational information and estimates. We are not appraisers, business brokers,
        investment bankers, certified public accountants, attorneys or financial advisors, and nothing on this site is
        appraisal, legal, tax, investment or financial advice.
      </p>
      <p>
        Valuation results are estimates produced by fixed rules applied to the information you enter. They are not an
        appraisal and are not a prediction of what any buyer will offer. Actual sale prices depend on verified financials,
        market conditions, buyer interest, deal structure, negotiation and many other factors.
      </p>
      <p>
        Licensing and tax information is a general summary that may be incomplete or out of date, and rules vary by city
        and county. Confirm anything you rely on with the relevant state board, your local permitting office and qualified
        professionals.
      </p>
      <p>
        Calculator answers are processed in your browser. If you choose to email your report, we store your email address
        and a summary of your result to send it to you. If you ask for a detailed explanation, a summary of your result is
        sent to our AI provider to write it.
      </p>
      <p>
        If we ever introduce you to a buyer, broker, lender or advisor and receive a fee for that introduction, we will
        tell you before we make it.
      </p>
    </div>
  );
}
