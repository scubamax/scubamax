import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCatalog, gradeView } from "@/lib/data";
import { color } from "@/lib/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ grade: string }> }): Promise<Metadata> {
  const { grade } = await params;
  return { title: `${grade}. Sınıf Dersleri`, description: `${grade}. sınıf MEB programına uygun konu anlatımları, testler ve sınavlar.` };
}

export default async function GradePage({ params }: { params: Promise<{ grade: string }> }) {
  const { grade } = await params;
  const c = await getCatalog();
  const gv = gradeView(c, Number(grade));
  if (!gv) notFound();
  const col = color(gv.grade.color);
  const program = gv.subjects[0]?.programNote;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="text-sm text-slate-500" aria-label="Konum"><Link href="/">Ana sayfa</Link> › {gv.grade.name}</nav>
      <div className={`mt-4 rounded-3xl p-8 text-white bg-gradient-to-br ${col.grad}`}>
        <h1 className="text-4xl font-black">{gv.grade.name}</h1>
        <p className="mt-2 text-lg text-white/90">{gv.grade.description}</p>
        {program && <p className="mt-3 text-sm bg-white/20 inline-block rounded-xl px-3 py-2 font-semibold">📌 {program}</p>}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
        {gv.subjects.map((s) => {
          const sc = color(s.color);
          const pct = s.topicCount ? Math.round((s.publishedCount / s.topicCount) * 100) : 0;
          return (
            <Link key={s.id} href={`/sinif/${grade}/${s.id}`} className={`rounded-3xl bg-white p-6 border-2 ${sc.border} hover:shadow-lg hover:-translate-y-1 transition`}>
              <div className={`w-16 h-16 rounded-2xl ${sc.soft} flex items-center justify-center text-4xl`}>{s.icon}</div>
              <h2 className={`text-xl font-black mt-4 ${sc.text}`}>{s.name}</h2>
              <p className="text-sm text-slate-500 mt-1">{s.topicCount} konu · {s.publishedCount} konu içerikleriyle hazır</p>
              <div className="h-2 bg-slate-100 rounded-full mt-3 overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="İçerik hazırlık oranı">
                <div className={`h-full ${sc.bg}`} style={{ width: `${pct}%` }} />
              </div>
            </Link>
          );
        })}
      </div>
      {Number(grade) === 3 && (
        <p className="mt-8 text-sm text-slate-600 bg-white rounded-2xl p-4 border border-slate-200">
          ℹ️ 3. sınıf programında Sosyal Bilgiler, Trafik Güvenliği ve İnsan Hakları dersleri yoktur. Trafik, aile, ülkemiz ve çevre konuları <strong>Hayat Bilgisi</strong> dersinde işlenir. Görsel Sanatlar, Müzik ve Beden Eğitimi ve Oyun dersleri için etkinlik köşesi hazırlanma aşamasındadır.
        </p>
      )}
    </div>
  );
}
