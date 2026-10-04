import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Disclaimer } from "@/components/Disclaimer";
import { GUIDES, getGuide } from "@/lib/guides";
import { TRADE_LIST } from "@/lib/trades";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  return g ? { title: g.title, description: g.summary } : {};
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const parent = g.category === "exit" ? { href: "/guides", label: "Selling guides" } : { href: "/retirement", label: "Retirement" };
  const related = GUIDES.filter((x) => x.category === g.category && x.slug !== g.slug).slice(0, 4);

  return (
    <article className="container narrow section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, parent, { label: g.title }]} />
      <p className="eyebrow">{g.question}</p>
      <h1>{g.title}</h1>
      <p className="lead">{g.summary}</p>
      <p className="small muted">{g.minutes} minute read · Educational information, not advice</p>

      {g.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {s.bullets && (
            <ul>
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <h2>What changes by trade</h2>
      {TRADE_LIST.map((t) => (
        <div key={t.slug} className="callout">
          <strong>{t.name}:</strong> {g.tradeCallouts[t.slug]}{" "}
          <Link href={`/${t.slug}/valuation`}>Value your {t.noun}</Link>
        </div>
      ))}

      {g.relatedTools.length > 0 && (
        <>
          <h3>Tools for this step</h3>
          <div className="btn-row">
            {g.relatedTools.map((t) => (
              <Link key={t.href} className="btn secondary" href={t.href}>
                {t.label}
              </Link>
            ))}
          </div>
        </>
      )}

      <h3 style={{ marginTop: 32 }}>Keep reading</h3>
      <ul>
        {related.map((r) => (
          <li key={r.slug}>
            <Link href={`/guides/${r.slug}`}>{r.title}</Link>
          </li>
        ))}
      </ul>
      <Disclaimer />
    </article>
  );
}
