import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="logo">
          RetireFrom<span>Trades</span>
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href="/hvac">HVAC</Link>
          <Link href="/plumbing">Plumbing</Link>
          <Link href="/roofing">Roofing</Link>
          <Link href="/guides">Selling guides</Link>
          <Link href="/retirement">Retirement</Link>
          <Link href="/tools">Tools</Link>
        </nav>
      </div>
    </header>
  );
}
