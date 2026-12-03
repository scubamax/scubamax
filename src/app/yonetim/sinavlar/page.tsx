import Link from "next/link";
import { getStore } from "@/lib/store";
import { sortBy } from "@/lib/data";
import { candidateQuestions, EXAM_TYPE_LABELS } from "@/lib/exam";
import type { Exam } from "@/lib/types";
import { deleteEntity, saveExam } from "../actions";
import { Field, Panel, btn, btnDanger, input } from "@/components/admin-ui";
import { DIFFICULTY_LABEL } from "@/lib/ui";

const EMPTY: Exam = { id: "", title: "", type: "sinif-deneme", gradeId: 3, description: "", durationMin: 30, mode: "rules", rules: { count: 20 }, questionIds: [], published: true, sort: 50 };

export default async function ExamsAdmin({ searchParams }: { searchParams: Promise<{ duzenle?: string }> }) {
  const { duzenle } = await searchParams;
  const c = await getStore().getCatalog();
  const exams = sortBy(c.exams);
  const e = exams.find((x) => x.id === duzenle) ?? EMPTY;
  const subjects = [...c.subjects].sort((a, b) => a.gradeId - b.gradeId || a.sort - b.sort);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">📝 Sınavlar</h1>
      <Panel title={e.id ? `Düzenle: ${e.title}` : "Yeni sınav hazırla"}>
        <form action={saveExam} className="space-y-3" key={e.id || "yeni"}>
          {e.id && <input type="hidden" name="id" value={e.id} />}
          <div className="grid md:grid-cols-4 gap-3">
            <Field label="Başlık"><input name="title" required defaultValue={e.title} className={input} /></Field>
            <Field label="Tür"><select name="type" defaultValue={e.type} className={input}>{Object.entries(EXAM_TYPE_LABELS).filter(([k]) => !k.startsWith("konu-")).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
            <Field label="Sınıf"><select name="gradeId" defaultValue={e.gradeId} className={input}>{c.grades.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select></Field>
            <Field label="Süre (dk)"><input name="durationMin" type="number" min={5} defaultValue={e.durationMin} className={input} /></Field>
          </div>
          <Field label="Açıklama"><input name="description" defaultValue={e.description} className={input} /></Field>
          <div className="grid md:grid-cols-3 gap-3">
            <Field label="Soru seçimi"><select name="mode" defaultValue={e.mode} className={input}><option value="rules">Kurallara göre otomatik (her girişte karışık)</option><option value="manual">Elle seçilmiş sabit sorular</option></select></Field>
            <Field label="Soru sayısı (otomatik)"><input name="count" type="number" min={1} defaultValue={e.rules.count} className={input} /></Field>
            <label className="flex items-center gap-2 font-bold mt-6"><input type="checkbox" name="published" value="1" defaultChecked={e.published} className="w-5 h-5" /> Yayında</label>
          </div>
          <fieldset className="rounded-2xl border p-3">
            <legend className="font-bold text-sm px-1">Otomatik seçim filtreleri (boş bırakılırsa tümü)</legend>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div><div className="font-bold mb-1">Dersler</div>{subjects.map((s) => <label key={s.id} className="flex gap-2"><input type="checkbox" name="subjectIds" value={s.id} defaultChecked={e.rules.subjectIds?.includes(s.id)} />{s.gradeId}. {s.name}</label>)}</div>
              <div><div className="font-bold mb-1">Zorluk</div>{Object.entries(DIFFICULTY_LABEL).map(([k, v]) => <label key={k} className="flex gap-2"><input type="checkbox" name="difficulties" value={k} defaultChecked={e.rules.difficulties?.includes(k as never)} />{v}</label>)}
                <div className="font-bold mb-1 mt-3">Soru havuzu</div>{[["tarama", "Konu tarama"], ["degerlendirme", "Konu sonu"], ["genel", "Genel"]].map(([k, v]) => <label key={k} className="flex gap-2"><input type="checkbox" name="pools" value={k} defaultChecked={e.rules.pools?.includes(k as never)} />{v}</label>)}</div>
              <div><div className="font-bold mb-1">Üniteler</div><div className="max-h-56 overflow-y-auto">{subjects.map((s) => c.units.filter((u) => u.subjectId === s.id).map((u) => <label key={u.id} className="flex gap-2"><input type="checkbox" name="unitIds" value={u.id} defaultChecked={e.rules.unitIds?.includes(u.id)} />{s.gradeId}. {s.name}: {u.name}</label>))}</div></div>
            </div>
          </fieldset>
          <Field label="Elle seçilen soru kimlikleri (manuel modda)" hint="Soru Bankası'ndaki kimlikleri virgül veya satırla ayırın.">
            <textarea name="questionIds" rows={3} defaultValue={e.questionIds.join("\n")} className={input + " font-mono text-xs"} />
          </Field>
          <div className="flex gap-2">
            <button className={btn}>Kaydet</button>
            {e.id && <Link href="/yonetim/sinavlar" className="px-4 py-2 rounded-xl bg-slate-100 font-bold">Yeni sınav</Link>}
          </div>
        </form>
      </Panel>
      <div className="overflow-x-auto rounded-3xl bg-white border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left"><tr><th className="p-3">Sınav</th><th className="p-3">Tür</th><th className="p-3">Uygun soru</th><th className="p-3">Durum</th><th className="p-3"></th></tr></thead>
          <tbody>
            {exams.map((x) => (
              <tr key={x.id} className="border-t">
                <td className="p-3 font-bold">{x.title}</td>
                <td className="p-3">{EXAM_TYPE_LABELS[x.type]}</td>
                <td className="p-3">{candidateQuestions(c, x).length} / hedef {x.mode === "manual" ? x.questionIds.length : x.rules.count}</td>
                <td className="p-3">{x.published ? "Yayında" : "Gizli"}</td>
                <td className="p-3 flex gap-2">
                  <Link href={`/yonetim/sinavlar?duzenle=${x.id}`} className="font-bold text-blue-700">Düzenle</Link>
                  <Link href={`/sinav/${x.id}`} className="font-bold text-slate-600" target="_blank">Önizle ↗</Link>
                  <form action={deleteEntity}><input type="hidden" name="kind" value="exams" /><input type="hidden" name="id" value={x.id} /><input type="hidden" name="return" value="/yonetim/sinavlar" /><button className={btnDanger + " text-xs"}>Sil</button></form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
