import Link from "next/link";
import type { Metadata } from "next";
import { getCatalog, sortBy } from "@/lib/data";
import { candidateQuestions, EXAM_TYPE_LABELS, topicExamId } from "@/lib/exam";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Deneme Sınavları", description: "3. ve 4. sınıf deneme sınavları, ünite ve konu tarama testleri." };

export default async function ExamsPage() {
  const c = await getCatalog();
  const exams = sortBy(c.exams.filter((e) => e.published));
  const topics = c.topics.filter((t) => t.status === "published");
  const subj = new Map(c.subjects.map((s) => [s.id, s]));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-4xl font-black">📝 Sınavlar ve Testler</h1>
      <p className="text-slate-600 mt-2 max-w-3xl">
        Tüm sınavlarda süre sayacı, soru haritası, boş soru takibi, otomatik puanlama, cevap anahtarı, çözümler ve eksik konu raporu bulunur. Sorular, yayımlanmış konuların soru bankasından seçilir; yeni konular eklendikçe sınavların kapsamı genişler.
      </p>
      {[3, 4].map((g) => {
        const list = exams.filter((e) => e.gradeId === g);
        return (
          <section key={g} className="mt-10">
            <h2 className="text-2xl font-black">{g}. Sınıf Deneme ve Genel Sınavlar</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {list.map((e) => {
                const n = Math.min(e.mode === "manual" ? e.questionIds.length : e.rules.count, candidateQuestions(c, e).length);
                return (
                  <Link key={e.id} href={`/sinav/${e.id}`} className="rounded-3xl bg-white p-5 border-2 border-slate-200 hover:border-blue-400 hover:shadow-md transition">
                    <span className="text-xs font-bold px-2 py-1 rounded-full bg-orange-100 text-orange-800">{EXAM_TYPE_LABELS[e.type]}</span>
                    <h3 className="font-extrabold text-lg mt-2">{e.title}</h3>
                    <p className="text-sm text-slate-600 mt-1">{e.description}</p>
                    <p className="text-sm font-bold mt-3">{n} soru · ⏱ {e.durationMin} dk</p>
                    {n < e.rules.count && e.mode === "rules" && (
                      <p className="text-xs text-orange-700 mt-1">Hedef {e.rules.count} soru; şu an bankada {n} uygun soru var.</p>
                    )}
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
      <section className="mt-12">
        <h2 className="text-2xl font-black">Konu Tarama ve Konu Sonu Testleri</h2>
        <div className="mt-4 overflow-x-auto rounded-3xl border border-slate-200 bg-white">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-sm">
              <tr><th className="p-3">Konu</th><th className="p-3">Ders</th><th className="p-3">Testler</th></tr>
            </thead>
            <tbody>
              {topics.map((t) => (
                <tr key={t.id} className="border-t">
                  <td className="p-3 font-bold">{t.title}</td>
                  <td className="p-3 text-sm">{t.gradeId}. Sınıf {subj.get(t.subjectId)?.name}</td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/sinav/${topicExamId(t.id, "tarama")}`} className="px-3 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold">Konu Tarama</Link>
                      <Link href={`/sinav/${topicExamId(t.id, "degerlendirme")}`} className="px-3 py-2 rounded-xl bg-orange-500 text-white text-sm font-bold">Konu Sonu</Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-500 mt-3">
          Dönem sonu sınavları, ilgili dönemin konuları tamamlandığında yönetim panelinden oluşturulacaktır.
        </p>
      </section>
    </div>
  );
}
