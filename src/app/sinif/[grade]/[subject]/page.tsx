import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCatalog, questionCounts, subjectView } from "@/lib/data";
import { color } from "@/lib/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }): Promise<Metadata> {
  const { subject } = await params;
  const c = await getCatalog();
  const s = c.subjects.find((x) => x.id === subject);
  return { title: s ? `${s.gradeId}. Sınıf ${s.name}` : "Ders" };
}

export default async function SubjectPage({ params }: { params: Promise<{ grade: string; subject: string }> }) {
  const { grade, subject } = await params;
  const c = await getCatalog();
  const sv = subjectView(c, subject);
  if (!sv || String(sv.subject.gradeId) !== grade) notFound();
  const col = color(sv.subject.color);
  const qc = questionCounts(c);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="text-sm text-slate-500" aria-label="Konum">
        <Link href="/">Ana sayfa</Link> › <Link href={`/sinif/${grade}`}>{grade}. Sınıf</Link> › {sv.subject.name}
      </nav>
      <div className={`mt-4 rounded-3xl p-8 text-white bg-gradient-to-br ${col.grad} flex items-center gap-5`}>
        <div className="text-6xl">{sv.subject.icon}</div>
        <div>
          <h1 className="text-3xl md:text-4xl font-black">{grade}. Sınıf {sv.subject.name}</h1>
          <p className="mt-1 text-white/90 text-sm">{sv.subject.programNote}</p>
        </div>
      </div>

      <ol className="mt-8 space-y-6">
        {sv.units.map((u, i) => (
          <li key={u.id} className="rounded-3xl bg-white border border-slate-200 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-black">
                <span className={`inline-flex w-9 h-9 rounded-xl ${col.bg} text-white items-center justify-center mr-2`}>{i + 1}</span>
                {u.name}
              </h2>
              {u.sourceUrl && (
                <a href={u.sourceUrl} target="_blank" rel="noreferrer" className="text-sm font-bold text-blue-700 underline">MEB program sayfası ↗</a>
              )}
            </div>
            <ul className="mt-4 grid gap-3">
              {u.topics.map((t) =>
                t.status === "published" ? (
                  <li key={t.id}>
                    <Link href={`/konu/${t.id}`} className={`flex items-center justify-between gap-3 rounded-2xl p-4 ${col.soft} border ${col.border} hover:shadow transition`}>
                      <div>
                        <div className="font-extrabold">{t.title}</div>
                        <div className="text-xs text-slate-600 mt-1">{t.outcomes.map((o) => o.code).join(" · ")}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold px-2 py-1 rounded-full bg-green-100 text-green-800">Hazır ✓</span>
                        <div className="text-xs text-slate-500 mt-1">{qc.get(t.id) ?? 0} soru</div>
                      </div>
                    </Link>
                  </li>
                ) : (
                  <li key={t.id} className="flex items-center justify-between gap-3 rounded-2xl p-4 bg-slate-50 border border-dashed border-slate-300">
                    <div>
                      <div className="font-bold text-slate-600">{t.title}</div>
                      <div className="text-xs text-slate-500 mt-1">
                        {t.outcomes.map((o) => `${o.code}${o.verified === false ? "*" : ""}`).join(" · ")}
                      </div>
                    </div>
                    <span className="text-xs font-bold px-2 py-1 rounded-full bg-slate-200 text-slate-600 shrink-0">Hazırlanıyor</span>
                  </li>
                ),
              )}
            </ul>
          </li>
        ))}
      </ol>
      <p className="text-xs text-slate-500 mt-6">
        "Hazırlanıyor" etiketli konuların içerikleri henüz eklenmedi; bu konular boş sayfa olarak açılmaz. * işaretli kazanım kodları kaynağından doğrulanacaktır.
      </p>
    </div>
  );
}
