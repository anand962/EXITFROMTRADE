import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GLOSSARY } from "@/lib/glossary";

export const metadata: Metadata = {
  title: "Glossary of business sale terms",
  description: "SDE, EBITDA, add-backs, multiples, LOI, Quality of Earnings, working capital peg and more, in plain English.",
};

export default function GlossaryPage() {
  return (
    <div className="container narrow section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Glossary" }]} />
      <h1>Plain-English glossary</h1>
      <p className="lead">The terms buyers, brokers and accountants will use, explained without jargon.</p>
      <dl>
        {GLOSSARY.map((t) => (
          <div key={t.slug} id={t.slug} style={{ marginBottom: 20 }}>
            <dt>
              <h3 style={{ marginBottom: 4 }}>{t.term}</h3>
            </dt>
            <dd style={{ margin: 0 }}>{t.definition}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
