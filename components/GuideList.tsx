import Link from "next/link";
import type { Guide } from "@/lib/guides";

export function GuideList({ guides }: { guides: Guide[] }) {
  return (
    <div className="grid">
      {guides.map((g) => (
        <Link key={g.slug} href={`/guides/${g.slug}`} className="card link">
          <h3>{g.title}</h3>
          <p className="small">{g.summary}</p>
          <span className="small muted">{g.minutes} minute read</span>
        </Link>
      ))}
    </div>
  );
}
