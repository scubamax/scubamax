import Link from "next/link";
import { getStore } from "@/lib/store";
import { sortBy } from "@/lib/data";
import { createTopic } from "../actions";
import { Field, Panel, btn, input } from "@/components/admin-ui";

const STATUS = { published: ["Yayında", "bg-green-100 text-green-800"], draft: ["Taslak", "bg-yellow-100 text-yellow-800"], planned: ["Planlandı", "bg-slate-100 text-slate-600"] } as const;

export default async function TopicsAdmin({ searchParams }: { searchParams: Promise<{ ders?: string }> }) {
  const { ders } = await searchParams;
  const c = await getStore().getCatalog();
  const subjects = [...c.subjects].sort((a, b) => a.gradeId - b.gradeId || a.sort - b.sort);
  const topics = sortBy(c.topics.filter((t) => !ders || t.subjectId === ders));
  const unitName = new Map(c.units.map((u) => [u.id, u.name]));
  const qCount = new Map<string, number>();
  for (const q of c.questions) qCount.set(q.topicId, (qCount.get(q.topicId) ?? 0) + 1);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">📚 Konular</h1>
      <Panel title="Yeni konu ekle">
        <form action={createTopic} className="grid md:grid-cols-3 gap-3 items-end">
          <Field label="Ünite">
            <select name="unitId" className={input}>
              {subjects.map((s) => (
                <optgroup key={s.id} label={`${s.gradeId}. sınıf – ${s.name}`}>
                  {sortBy(c.units.filter((u) => u.subjectId === s.id)).map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
                </optgroup>
              ))}
            </select>
          </Field>
          <Field label="Konu başlığı"><input name="title" required className={input} /></Field>
          <button className={btn}>Oluştur ve düzenle →</button>
        </form>
      </Panel>
      <form className="flex gap-2 items-end">
        <Field label="Derse göre filtrele">
          <select name="ders" defaultValue={ders ?? ""} className={input}>
            <option value="">Tümü</option>
            {subjects.map((s) => <option key={s.id} value={s.id}>{s.gradeId}. sınıf – {s.name}</option>)}
          </select>
        </Field>
        <button className={btn}>Filtrele</button>
      </form>
      <div className="overflow-x-auto rounded-3xl bg-white border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left"><tr><th className="p-3">Konu</th><th className="p-3">Ünite</th><th className="p-3">Durum</th><th className="p-3">Soru</th><th className="p-3"></th></tr></thead>
          <tbody>
            {topics.map((t) => (
              <tr key={t.id} className="border-t">
                <td className="p-3 font-bold">{t.gradeId}. · {t.title}</td>
                <td className="p-3">{unitName.get(t.unitId)}</td>
                <td className="p-3"><span className={`px-2 py-1 rounded-full font-bold text-xs ${STATUS[t.status][1]}`}>{STATUS[t.status][0]}</span></td>
                <td className="p-3">{qCount.get(t.id) ?? 0}</td>
                <td className="p-3"><Link href={`/yonetim/konular/${t.id}`} className="font-bold text-blue-700">Düzenle →</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
