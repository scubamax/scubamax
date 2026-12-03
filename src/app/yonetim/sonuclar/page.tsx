import { getStore } from "@/lib/store";
import { Field, Panel, btn, input } from "@/components/admin-ui";

export default async function ResultsAdmin({ searchParams }: { searchParams: Promise<{ ogrenci?: string }> }) {
  const { ogrenci } = await searchParams;
  const store = getStore();
  const [users, attempts, c] = await Promise.all([store.listUsers(), store.listAttempts({ userId: ogrenci || undefined, limit: 1000 }), store.getCatalog()]);
  const students = users.filter((u) => u.role === "student");
  const name = new Map(users.map((u) => [u.id, u.displayName]));
  const topicTitle = new Map(c.topics.map((t) => [t.id, t.title]));

  // Öğrenci bazında gelişim özeti
  const perStudent = students.map((s) => {
    const list = attempts.filter((a) => a.userId === s.id);
    const avg = list.length ? Math.round(list.reduce((t, a) => t + a.result.percent, 0) / list.length) : null;
    const topic = new Map<string, { c: number; t: number }>();
    for (const a of list) for (const q of a.questions) {
      const v = topic.get(q.topicId) ?? { c: 0, t: 0 };
      v.t++; if (q.isCorrect) v.c++;
      topic.set(q.topicId, v);
    }
    const weak = [...topic].filter(([, v]) => v.t >= 3 && v.c / v.t < 0.7).map(([id, v]) => `${topicTitle.get(id) ?? id} (%${Math.round((v.c / v.t) * 100)})`);
    const trend = list.slice(0, 5).map((a) => a.result.percent).reverse();
    return { s, count: list.length, avg, weak, trend };
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">📈 Sonuçlar ve Öğrenci Gelişimi</h1>
      <form className="flex gap-2 items-end">
        <Field label="Öğrenci">
          <select name="ogrenci" defaultValue={ogrenci ?? ""} className={input}>
            <option value="">Tüm sonuçlar</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.displayName} ({s.username})</option>)}
          </select>
        </Field>
        <button className={btn}>Göster</button>
      </form>
      {!ogrenci && (
        <Panel title="Öğrenci gelişim özeti">
          {perStudent.length ? (
            <table className="w-full text-sm">
              <thead className="text-left"><tr><th className="p-2">Öğrenci</th><th className="p-2">Sınav</th><th className="p-2">Ortalama</th><th className="p-2">Son 5 sonuç</th><th className="p-2">Eksik konular</th></tr></thead>
              <tbody>
                {perStudent.map((p) => (
                  <tr key={p.s.id} className="border-t align-top">
                    <td className="p-2 font-bold">{p.s.displayName}</td>
                    <td className="p-2">{p.count}</td>
                    <td className="p-2">{p.avg === null ? "-" : `%${p.avg}`}</td>
                    <td className="p-2">{p.trend.map((x) => `%${x}`).join(" → ") || "-"}</td>
                    <td className="p-2">{p.weak.join(", ") || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <p className="text-sm text-slate-600">Henüz öğrenci hesabı yok.</p>}
        </Panel>
      )}
      <div className="overflow-x-auto rounded-3xl bg-white border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left"><tr><th className="p-3">Tarih</th><th className="p-3">Öğrenci</th><th className="p-3">Sınav</th><th className="p-3">D/Y/B</th><th className="p-3">Başarı</th><th className="p-3">Eksik konular</th></tr></thead>
          <tbody>
            {attempts.map((a) => (
              <tr key={a.id} className="border-t align-top">
                <td className="p-3 whitespace-nowrap">{new Date(a.finishedAt).toLocaleString("tr-TR")}</td>
                <td className="p-3">{a.userId ? name.get(a.userId) ?? "silinmiş" : <span className="text-slate-400">Misafir{a.guestName ? ` (${a.guestName})` : ""}</span>}</td>
                <td className="p-3">{a.examTitle}</td>
                <td className="p-3">{a.result.correct}/{a.result.wrong}/{a.result.blank}</td>
                <td className="p-3 font-black">%{a.result.percent}</td>
                <td className="p-3">{a.result.weakTopics.map((w) => w.title).join(", ") || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!attempts.length && <p className="p-4 text-slate-600">Kayıtlı sonuç yok.</p>}
      </div>
    </div>
  );
}
