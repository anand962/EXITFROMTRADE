import Link from "next/link";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <div className="disclaimer">
      <strong>Educational only, not advice.</strong> RetireFromTrades is not an appraiser, business broker, CPA,
      lawyer or financial advisor. Values and figures are estimates from published ranges and our own rules
      {compact ? "" : ", and real offers depend on buyers, deal terms and verified financials"}. Talk to qualified
      professionals before making decisions. <Link href="/methodology">How we calculate</Link> ·{" "}
      <Link href="/disclaimer">Full disclaimer</Link>
    </div>
  );
}
