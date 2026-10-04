import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { SITE } from "@/lib/site";
import { STATES } from "@/lib/states";
import { TRADE_LIST } from "@/lib/trades";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/guides",
    "/retirement",
    "/tools",
    "/tools/exit-readiness",
    "/tools/owner-dependence",
    "/tools/add-back-finder",
    "/tools/after-tax-proceeds",
    "/tools/retirement-gap",
    "/glossary",
    "/methodology",
    "/about",
    "/disclaimer",
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    ...TRADE_LIST.flatMap((t) => [
      `/${t.slug}`,
      `/${t.slug}/valuation`,
      `/${t.slug}/buyers`,
      ...t.drivers.map((d) => `/${t.slug}/value-drivers/${d.slug}`),
      ...STATES.map((s) => `/${t.slug}/${s.slug}`),
    ]),
  ];
  return paths.map((p) => ({ url: `${SITE.url}${p}` }));
}
