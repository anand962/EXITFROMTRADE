import Link from "next/link";
import { TRADE_LIST } from "@/lib/trades";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>RetireFromTrades</h4>
            <p className="small">
              Free, trade-specific tools and guides for owners of US HVAC, plumbing and roofing businesses planning
              to sell or retire. We do not list businesses for sale.
            </p>
          </div>
          <div>
            <h4>Value your business</h4>
            <ul>
              {TRADE_LIST.map((t) => (
                <li key={t.slug}>
                  <Link href={`/${t.slug}/valuation`}>{t.name} valuation</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Learn</h4>
            <ul>
              <li><Link href="/guides">Selling guides</Link></li>
              <li><Link href="/retirement">Retirement guides</Link></li>
              <li><Link href="/glossary">Glossary</Link></li>
              <li><Link href="/tools">All tools</Link></li>
            </ul>
          </div>
          <div>
            <h4>Trust</h4>
            <ul>
              <li><Link href="/methodology">How we calculate value</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/disclaimer">Disclaimer</Link></li>
            </ul>
          </div>
        </div>
        <p className="small" style={{ marginTop: 24 }}>
          © {new Date().getFullYear()} RetireFromTrades. Educational information only. Not legal, tax, investment or
          appraisal advice.
        </p>
      </div>
    </footer>
  );
}
