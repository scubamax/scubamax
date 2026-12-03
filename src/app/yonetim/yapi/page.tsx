import { getStore } from "@/lib/store";
import { sortBy } from "@/lib/data";
import { deleteEntity, saveGrade, saveSubject, saveUnit } from "../actions";
import { Field, Panel, btn, btnDanger, input } from "@/components/admin-ui";
import { COLORS } from "@/lib/ui";

export default async function StructurePage() {
  const c = await getStore().getCatalog();
  const colors = Object.keys(COLORS);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">🏫 Sınıf, Ders ve Ünite Yapısı</h1>
      <Panel title="Sınıf ekle / güncelle">
        <form action={saveGrade} className="grid md:grid-cols-5 gap-3 items-end">
          <Field label="Sınıf no"><input name="id" type="number" min={1} max={12} required className={input} /></Field>
          <Field label="Ad"><input name="name" placeholder="5. Sınıf" className={input} /></Field>
          <Field label="Açıklama"><input name="description" className={input} /></Field>
          <Field label="Renk"><select name="color" className={input}>{colors.map((k) => <option key={k}>{k}</option>)}</select></Field>
          <button className={btn}>Kaydet</button>
        </form>
        <ul className="mt-3 flex flex-wrap gap-2">{c.grades.map((g) => <li key={g.id} className="px-3 py-1 rounded-xl bg-slate-100 font-bold">{g.name}</li>)}</ul>
      </Panel>
      <Panel title="Ders ekle">
        <form action={saveSubject} className="grid md:grid-cols-3 gap-3 items-end">
          <Field label="Sınıf"><select name="gradeId" className={input}>{c.grades.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select></Field>
          <Field label="Ders adı"><input name="name" required className={input} /></Field>
          <Field label="Simge (emoji)"><input name="icon" placeholder="📘" className={input} /></Field>
          <Field label="Renk"><select name="color" className={input}>{colors.map((k) => <option key={k}>{k}</option>)}</select></Field>
          <Field label="Program"><select name="program" className={input}><option value="maarif-2024">Maarif Modeli</option><option value="meb-2018">MEB 2018</option></select></Field>
          <Field label="Program notu"><input name="programNote" className={input} /></Field>
          <button className={btn}>Ders ekle</button>
        </form>
      </Panel>
      <Panel title="Ünite / tema ekle">
        <form action={saveUnit} className="grid md:grid-cols-4 gap-3 items-end">
          <Field label="Ders"><select name="subjectId" className={input}>{sortBy(c.subjects).sort((a, b) => a.gradeId - b.gradeId).map((s) => <option key={s.id} value={s.id}>{s.gradeId}. sınıf – {s.name}</option>)}</select></Field>
          <Field label="Ünite adı"><input name="name" required className={input} /></Field>
          <Field label="MEB kaynak bağlantısı"><input name="sourceUrl" type="url" className={input} /></Field>
          <button className={btn}>Ünite ekle</button>
        </form>
      </Panel>
      {c.grades.map((g) => (
        <Panel key={g.id} title={g.name}>
          {sortBy(c.subjects.filter((s) => s.gradeId === g.id)).map((s) => (
            <details key={s.id} className="border-t py-2">
              <summary className="font-bold cursor-pointer">{s.icon} {s.name} <span className="text-xs text-slate-500">({c.units.filter((u) => u.subjectId === s.id).length} ünite)</span></summary>
              <ul className="mt-2 ml-6 space-y-1 text-sm">
                {sortBy(c.units.filter((u) => u.subjectId === s.id)).map((u) => (
                  <li key={u.id} className="flex items-center gap-2">
                    <span className="flex-1">{u.name} <span className="text-slate-400">({c.topics.filter((t) => t.unitId === u.id).length} konu)</span></span>
                    <form action={deleteEntity}>
                      <input type="hidden" name="kind" value="units" /><input type="hidden" name="id" value={u.id} /><input type="hidden" name="return" value="/yonetim/yapi" />
                      <button className={btnDanger + " text-xs"}>Sil</button>
                    </form>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </Panel>
      ))}
    </div>
  );
}
