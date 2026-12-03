import type { MetadataRoute } from "next";
import { getStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL ?? "http://localhost:3000";
  const c = await getStore().getCatalog();
  return [
    { url: base },
    { url: `${base}/sinavlar` },
    { url: `${base}/veli-ogretmen` },
    ...c.grades.map((g) => ({ url: `${base}/sinif/${g.id}` })),
    ...c.subjects.map((s) => ({ url: `${base}/sinif/${s.gradeId}/${s.id}` })),
    ...c.topics.filter((t) => t.status === "published").map((t) => ({ url: `${base}/konu/${t.id}`, lastModified: t.updatedAt })),
  ];
}
