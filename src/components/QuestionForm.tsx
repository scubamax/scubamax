import { Field, btn, input } from "@/components/admin-ui";

export function QuestionForm({ action, topicId, ret, outcomes, q }: { action: (f: FormData) => Promise<void>; topicId: string; ret: string; outcomes: string[]; q?: { id: string; stem: string; options: string[]; answer: number; explanation: string; outcomeCode: string; difficulty: string; pool: string } }) {
  return (
    <form action={action} className="grid gap-3 mt-3 rounded-2xl bg-slate-50 p-4">
      <input type="hidden" name="topicId" value={topicId} />
      <input type="hidden" name="return" value={ret} />
      {q && <input type="hidden" name="id" value={q.id} />}
      <Field label={q ? "Soruyu düzenle" : "Yeni soru"}><textarea name="stem" required rows={2} defaultValue={q?.stem} className={input} /></Field>
      <div className="grid md:grid-cols-2 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <Field key={i} label={`Seçenek ${"ABCD"[i]}`}><input name={`opt${i}`} defaultValue={q?.options[i] ?? ""} required={i < 2} className={input} /></Field>
        ))}
      </div>
      <div className="grid md:grid-cols-4 gap-2">
        <Field label="Doğru cevap"><select name="answer" defaultValue={q?.answer ?? 0} className={input}>{[0, 1, 2, 3].map((i) => <option key={i} value={i}>{"ABCD"[i]}</option>)}</select></Field>
        <Field label="Zorluk"><select name="difficulty" defaultValue={q?.difficulty ?? "orta"} className={input}><option value="kolay">Kolay</option><option value="orta">Orta</option><option value="zor">Zor</option><option value="yeni-nesil">Yeni nesil</option></select></Field>
        <Field label="Havuz"><select name="pool" defaultValue={q?.pool ?? "tarama"} className={input}><option value="tarama">Konu tarama</option><option value="degerlendirme">Konu sonu değerlendirme</option><option value="genel">Genel (yalnız sınavlar)</option></select></Field>
        <Field label="Kazanım kodu"><input name="outcomeCode" list={`oc-${topicId}`} defaultValue={q?.outcomeCode ?? outcomes[0] ?? ""} className={input} /><datalist id={`oc-${topicId}`}>{outcomes.map((o) => <option key={o} value={o} />)}</datalist></Field>
      </div>
      <Field label="Çözüm / açıklama (zorunlu)"><textarea name="explanation" required rows={2} defaultValue={q?.explanation} className={input} /></Field>
      <button className={btn + " w-fit"}>{q ? "Güncelle" : "Soru ekle"}</button>
    </form>
  );
}
