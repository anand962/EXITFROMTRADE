"use client";

export function MoneyInput({ id, value, onChange, placeholder }: { id: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <span className="money" style={{ display: "block" }}>
      <input id={id} inputMode="numeric" type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </span>
  );
}

export function toNum(s: string): number {
  const n = Number(s.replace(/[$,%\s]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export function fmt(n: number): string {
  return `${n < 0 ? "-" : ""}$${Math.round(Math.abs(n)).toLocaleString("en-US")}`;
}
