import Link from "next/link";
import { Disclaimer } from "@/components/Disclaimer";
import { GUIDES } from "@/lib/guides";
import { TRADE_LIST } from "@/lib/trades";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">For HVAC, plumbing and roofing owners</p>
          <h1>What is your trades business worth, and are you ready to sell?</h1>
          <p className="lead">
            Free valuation calculators built for your trade, not generic small business. Answer questions about how your
            company actually runs and get a value range, what pushes it up or down, and what to fix before you sell or
            retire.
          </p>
          <div className="grid" style={{ marginTop: 28 }}>
            {TRADE_LIST.map((t) => (
              <Link key={t.slug} href={`/${t.slug}/valuation`} className="card link trade-card">
                <h3>{t.tagline}</h3>
                <p className="muted small">About 10 minutes. No sign-up needed to see your result.</p>
                <span className="btn">Value my {t.name.toLowerCase()} business</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 style={{ marginTop: 0 }}>What you get</h2>
          <div className="grid">
            <div className="card">
              <h3>A value range, not a guess</h3>
              <p>Low, likely and high values from transparent rules, so the same answers always give the same result.</p>
            </div>
            <div className="card">
              <h3>What moves your price</h3>
              <p>The drivers buyers in your trade care about most, from maintenance agreements to storm revenue to who holds the license.</p>
            </div>
            <div className="card">
              <h3>Your exit readiness score</h3>
              <p>A 0 to 100 score on how sellable the business is today, with the five fixes worth the most money.</p>
            </div>
            <div className="card">
              <h3>Built for your state</h3>
              <p>Licensing transfer, buyer demand and taxes differ by state. We account for it where it changes the answer.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#f3f1ec" }}>
        <div className="container">
          <h2 style={{ marginTop: 0 }}>Pick your trade</h2>
          <div className="grid">
            {TRADE_LIST.map((t) => (
              <Link key={t.slug} href={`/${t.slug}`} className="card link">
                <h3>{t.name} owners</h3>
                <p className="small">{t.intro}</p>
                <span className="small" style={{ fontWeight: 700 }}>Go to the {t.name} hub →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 style={{ marginTop: 0 }}>Start with the questions owners ask most</h2>
          <div className="grid">
            {GUIDES.slice(0, 6).map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}`} className="card link">
                <p className="eyebrow">{g.category === "exit" ? "Selling" : "Retirement"}</p>
                <h3>{g.question}</h3>
                <p className="small muted">{g.summary}</p>
              </Link>
            ))}
          </div>
          <div className="callout info" style={{ marginTop: 32 }}>
            <strong>We are not a broker.</strong> We do not list businesses or take your listing. The tools are free and
            the results are yours. <Link href="/about">Why we built this</Link>.
          </div>
          <Disclaimer />
        </div>
      </section>
    </>
  );
}
