import Link from "next/link";
import { notFound } from "next/navigation";
import { getStore } from "@/lib/store";
import { sortBy } from "@/lib/data";
import type { TopicContent } from "@/lib/types";
import { deleteEntity, removeAttachment, saveQuestion, saveTopic, uploadAttachment } from "../../actions";
import { Field, Panel, btn, btnDanger, btnGhost, input } from "@/components/admin-ui";
import { QuestionForm } from "@/components/QuestionForm";
import { DIFFICULTY_LABEL } from "@/lib/ui";

const TEMPLATE: TopicContent = {
  lesson: { intro: "", goals: [""], sections: [{ heading: "", body: "", important: "" }], examples: [{ question: "", steps: [""], answer: "" }], dailyLife: [""], summary: [""], selfCheck: [""], selfCheckAnswers: [""] },
  slides: [{ title: "", emoji: "📘", kind: "info", bullets: [""] }],
  conceptMap: { center: "", branches: [{ label: "", items: [""] }] },
  infoCards: [{ emoji: "💡", front: "", back: "" }],
  activities: {
    trueFalse: [{ statement: "", answer: true, explain: "" }],
    matching: [{ left: "", right: "" }],
    fillBlanks: [{ text: "Cümlede ___ boşluk", answer: "", options: [""] }],
    wordSearch: { words: [""], hint: "" },
    dragDrop: { categories: [""], items: [{ label: "", category: "" }] },
    quiz: [{ q: "", options: ["", "", ""], answer: 0 }],
  },
};

export default async function TopicEdit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await getStore().getCatalog();
  const t = c.topics.find((x) => x.id === id);
  if (!t) notFound();
  const qs = c.questions.filter((q) => q.topicId === id);
  const subjects = [...c.subjects].sort((a, b) => a.gradeId - b.gradeId || a.sort - b.sort);
  const ret = `/yonetim/konular/${id}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-black flex-1">✏️ {t.title}</h1>
        {t.status === "published" && <Link href={`/konu/${t.id}`} className={btnGhost} target="_blank">Sitede gör ↗</Link>}
      </div>
      <form action={saveTopic} className="space-y-6">
        <input type="hidden" name="id" value={t.id} />
        <Panel title="Temel bilgiler">
          <div className="grid md:grid-cols-2 gap-3">
            <Field label="Başlık"><input name="title" defaultValue={t.title} className={input} /></Field>
            <Field label="Ünite">
              <select name="unitId" defaultValue={t.unitId} className={input}>
                {subjects.map((s) => (
                  <optgroup key={s.id} label={`${s.gradeId}. sınıf – ${s.name}`}>
                    {sortBy(c.units.filter((u) => u.subjectId === s.id)).map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
                  </optgroup>
                ))}
              </select>
            </Field>
            <Field label="Kısa açıklama"><input name="summary" defaultValue={t.summary} className={input} /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Durum">
                <select name="status" defaultValue={t.status} className={input}>
                  <option value="published">Yayında</option><option value="draft">Taslak</option><option value="planned">Planlandı</option>
                </select>
              </Field>
              <Field label="Sıra"><input name="sort" type="number" defaultValue={t.sort} className={input} /></Field>
            </div>
          </div>
          <div className="mt-3">
            <Field label="Öğrenme çıktıları (MEB kazanımları)" hint='Her satıra "KOD | metin". Doğrulanmamış kodun sonuna * ekleyin, ör. "M.4.1.1.1* | ..."'>
              <textarea name="outcomes" rows={4} defaultValue={t.outcomes.map((o) => `${o.code}${o.verified === false ? "*" : ""} | ${o.text}`).join("\n")} className={input + " font-mono text-sm"} />
            </Field>
          </div>
          <div className="mt-3">
            <Field label="Kaynaklar" hint='Her satıra "başlık | https://bağlantı" (bağlantı isteğe bağlı)'>
              <textarea name="sources" rows={3} defaultValue={t.sources.map((s) => (s.url ? `${s.title} | ${s.url}` : s.title)).join("\n")} className={input + " font-mono text-sm"} />
            </Field>
          </div>
        </Panel>
        <Panel title="🎬 Video">
          <div className="grid md:grid-cols-3 gap-3">
            <Field label="Video bağlantısı (YouTube veya izinli kaynak)"><input name="videoUrl" type="url" defaultValue={t.video.url ?? ""} className={input} placeholder="https://www.youtube.com/watch?v=..." /></Field>
            <Field label="Kaynak / kanal adı"><input name="videoProvider" defaultValue={t.video.provider ?? ""} className={input} /></Field>
            <label className="flex items-center gap-2 font-bold text-sm mt-6">
              <input type="checkbox" name="videoVerified" value="1" className="w-5 h-5" /> Bağlantıyı açıp içeriği ve kullanım iznini kontrol ettim
            </label>
          </div>
          <p className="text-xs text-slate-500 mt-1">{t.video.verifiedAt ? `Son doğrulama: ${new Date(t.video.verifiedAt).toLocaleString("tr-TR")}` : "Doğrulanmış bağlantı yok."}</p>
          <div className="mt-3">
            <Field label="Animasyonlu anlatım sahneleri (JSON)" hint='[{"title":"...","emoji":"🔢","visual":"ekranda görünen","narration":"öğretmenin sesli anlatımı"}]'>
              <textarea name="scenes" rows={8} defaultValue={JSON.stringify(t.video.scenes, null, 2)} className={input + " font-mono text-xs"} />
            </Field>
          </div>
        </Panel>
        <Panel title="📖 Konu içeriği (anlatım, sunum, kavram haritası, bilgi kartları, etkinlikler)">
          <p className="text-xs text-slate-500 mb-2">JSON biçiminde düzenlenir. Boş konularda şablon hazır gelir; tüm alanları doldurun. Gövde metinlerinde **kalın** ve "- " ile madde kullanılabilir.</p>
          <textarea name="content" rows={24} defaultValue={JSON.stringify(t.content ?? TEMPLATE, null, 2)} className={input + " font-mono text-xs"} />
        </Panel>
        <button className={btn + " text-lg px-6 py-3"}>💾 Konuyu kaydet</button>
      </form>

      <Panel title="📎 Sunum / PDF / görsel yükle">
        <form action={uploadAttachment} className="grid md:grid-cols-3 gap-3 items-end">
          <input type="hidden" name="id" value={t.id} />
          <Field label="Başlık"><input name="title" className={input} /></Field>
          <Field label="Dosya (PDF, PPT/PPTX, PNG/JPG, en çok 20 MB)"><input name="file" type="file" accept=".pdf,.ppt,.pptx,image/png,image/jpeg,image/webp" required className={input} /></Field>
          <button className={btn}>Yükle</button>
        </form>
        <ul className="mt-3 space-y-1">
          {t.attachments.map((a) => (
            <li key={a.id} className="flex items-center gap-2 text-sm">
              <a href={a.url} target="_blank" rel="noreferrer" className="underline flex-1">{a.title}</a>
              <form action={removeAttachment}><input type="hidden" name="id" value={t.id} /><input type="hidden" name="attachmentId" value={a.id} /><button className={btnDanger + " text-xs"}>Kaldır</button></form>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title={`❓ Bu konunun soruları (${qs.length})`}>
        <QuestionForm action={saveQuestion} topicId={t.id} ret={ret} outcomes={t.outcomes.map((o) => o.code)} />
        <ol className="mt-4 space-y-2">
          {qs.map((q, i) => (
            <li key={q.id} className="rounded-2xl border p-3 text-sm">
              <details>
                <summary className="cursor-pointer"><strong>{i + 1}.</strong> [{q.pool} · {DIFFICULTY_LABEL[q.difficulty]} · {q.outcomeCode}] {q.stem}</summary>
                <QuestionForm action={saveQuestion} topicId={t.id} ret={ret} outcomes={t.outcomes.map((o) => o.code)} q={q} />
                <form action={deleteEntity} className="mt-2">
                  <input type="hidden" name="kind" value="questions" /><input type="hidden" name="id" value={q.id} /><input type="hidden" name="return" value={ret} />
                  <button className={btnDanger + " text-xs"}>Soruyu sil</button>
                </form>
              </details>
            </li>
          ))}
        </ol>
      </Panel>

      <form action={deleteEntity}>
        <input type="hidden" name="kind" value="topics" /><input type="hidden" name="id" value={t.id} /><input type="hidden" name="return" value="/yonetim/konular" />
        <button className={btnDanger}>Konuyu sil (önce soruları silinmeli)</button>
      </form>
    </div>
  );
}

