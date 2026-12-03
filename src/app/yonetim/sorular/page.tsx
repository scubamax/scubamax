import Link from "next/link";
import { getStore } from "@/lib/store";
import { saveQuestion } from "../actions";
import { QuestionForm } from "@/components/QuestionForm";
import { Field, Panel, btn, input } from "@/components/admin-ui";
import { DIFFICULTY_LABEL } from "@/lib/ui";

export default async function QuestionsAdmin({ searchParams }: { searchParams: Promise<{ konu?: string; zorluk?: string }> }) {
  const { konu, zorluk } = await searchParams;
  const c = await getStore().getCatalog();
  const topics = [...c.topics].sort((a, b) => a.gradeId - b.gradeId || a.subjectId.localeCompare(b.subjectId) || a.sort - b.sort);
  const list = c.questions.filter((q) => (!konu || q.topicId === konu) && (!zorluk || q.difficulty === zorluk));
  const title = new Map(c.topics.map((t) => [t.id, t.title]));
  const selected = c.topics.find((t) => t.id === konu);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">❓ Soru Bankası <span className="text-lg text-slate-500">({c.questions.length} soru)</span></h1>
      <form className="flex flex-wrap gap-2 items-end">
        <Field label="Konu">
          <select name="konu" defaultValue={konu ?? ""} className={input}>
            <option value="">Tüm konular</option>
            {topics.map((t) => <option key={t.id} value={t.id}>{t.gradeId}. sınıf – {t.title}</option>)}
          </select>
        </Field>
        <Field label="Zorluk">
          <select name="zorluk" defaultValue={zorluk ?? ""} className={input}>
            <option value="">Tümü</option>
            {Object.entries(DIFFICULTY_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </Field>
        <button className={btn}>Filtrele</button>
      </form>
      <Panel title="Soru ekle">
        {selected ? (
          <QuestionForm action={saveQuestion} topicId={selected.id} ret={`/yonetim/sorular?konu=${selected.id}`} outcomes={selected.outcomes.map((o) => o.code)} />
        ) : (
          <p className="text-sm text-slate-600">Soru eklemek için yukarıdan bir konu seçip filtreleyin.</p>
        )}
      </Panel>
      <div className="overflow-x-auto rounded-3xl bg-white border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left"><tr><th className="p-3">Soru</th><th className="p-3">Konu</th><th className="p-3">Zorluk</th><th className="p-3">Havuz</th><th className="p-3">Kazanım</th></tr></thead>
          <tbody>
            {list.slice(0, 300).map((q) => (
              <tr key={q.id} className="border-t align-top">
                <td className="p-3 max-w-md">{q.stem}<div className="text-green-700 font-bold mt-1">✔ {q.options[q.answer]}</div></td>
                <td className="p-3"><Link className="underline" href={`/yonetim/konular/${q.topicId}`}>{title.get(q.topicId)}</Link></td>
                <td className="p-3">{DIFFICULTY_LABEL[q.difficulty]}</td>
                <td className="p-3">{q.pool}</td>
                <td className="p-3">{q.outcomeCode}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length > 300 && <p className="p-3 text-sm text-slate-500">İlk 300 soru gösteriliyor; filtre kullanın.</p>}
      </div>
    </div>
  );
}
