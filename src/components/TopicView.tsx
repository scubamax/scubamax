"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Subject, Topic } from "@/lib/types";
import { color, cx } from "@/lib/ui";
import { touchTopic, useProgress } from "@/lib/progress-client";
import { VideoLesson } from "./VideoLesson";
import { Markdown } from "./Markdown";
import { DragDrop, FillBlanks, Matching, Quiz, TrueFalse, WordSearch } from "./Activities";

const TABS = [
  { id: "video", label: "Video Ders", icon: "🎬" },
  { id: "sunum", label: "Görsel Sunum", icon: "🖼️" },
  { id: "anlatim", label: "Konu Anlatımı", icon: "📖" },
  { id: "etkinlik", label: "Etkinlikler", icon: "🎮" },
  { id: "test", label: "Testler", icon: "📝" },
] as const;

const ACTIVITY_KINDS = ["dogru-yanlis", "eslestirme", "bosluk-doldurma", "kelime-bulmaca", "surukle-birak", "bilgi-yarismasi"];

export function TopicView({
  topic,
  subject,
  unitName,
  counts,
  initialTab,
}: {
  topic: Topic;
  subject: Subject;
  unitName: string;
  counts: { tarama: number; degerlendirme: number };
  initialTab?: string;
}) {
  const [tab, setTab] = useState<string>(TABS.some((t) => t.id === initialTab) ? initialTab! : "video");
  const { progress, update } = useProgress();
  const col = color(subject.color);
  const content = topic.content!;
  const tp = progress.topics[topic.id];

  useEffect(() => {
    update((p) => touchTopic(p, topic.id, { section: tab }));
  }, [tab, topic.id, update]);

  useEffect(() => {
    fetch(`/api/topics/${topic.id}/view`, { method: "POST" }).catch(() => undefined);
  }, [topic.id]);

  const onWatched = useCallback(() => update((p) => touchTopic(p, topic.id, { video: true })), [topic.id, update]);
  const onActivity = useCallback((kind: string) => update((p) => touchTopic(p, topic.id, { activity: kind })), [topic.id, update]);

  const steps = [
    tp?.video,
    tp?.sections.includes("sunum"),
    tp?.sections.includes("anlatim"),
    (tp?.activities.length ?? 0) >= 3,
    tp?.completed,
  ];
  const pct = Math.round((steps.filter(Boolean).length / steps.length) * 100);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <nav className="text-sm text-slate-500" aria-label="Konum">
        <Link href="/">Ana sayfa</Link> › <Link href={`/sinif/${subject.gradeId}`}>{subject.gradeId}. Sınıf</Link> ›{" "}
        <Link href={`/sinif/${subject.gradeId}/${subject.id}`}>{subject.name}</Link> › {topic.title}
      </nav>

      <header className={`mt-4 rounded-3xl p-6 md:p-8 text-white bg-gradient-to-br ${col.grad}`}>
        <div className="flex flex-wrap items-start gap-4">
          <div className="text-5xl" aria-hidden>{subject.icon}</div>
          <div className="flex-1 min-w-60">
            <p className="font-bold text-white/85">{subject.gradeId}. Sınıf · {subject.name} · {unitName}</p>
            <h1 className="text-3xl md:text-4xl font-black mt-1">{topic.title}</h1>
            <p className="mt-2 text-white/90">{topic.summary}</p>
          </div>
          <div className="bg-white/20 rounded-2xl p-4 min-w-40">
            <div className="text-sm font-bold">Konu ilerlemem</div>
            <div className="text-3xl font-black">%{pct}</div>
            <div className="h-2 bg-white/30 rounded-full mt-2 overflow-hidden"><div className="h-full bg-yellow-300" style={{ width: `${pct}%` }} /></div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {topic.outcomes.map((o) => (
            <span key={o.code + o.text} className="text-xs bg-white/20 rounded-full px-3 py-1 font-semibold" title={o.text}>
              🎯 {o.code}{o.verified === false ? "*" : ""}
            </span>
          ))}
        </div>
      </header>

      <div className="sticky top-16 z-30 bg-slate-50/95 backdrop-blur py-3 mt-4 -mx-4 px-4" role="tablist" aria-label="Konu bölümleri">
        <div className="flex gap-2 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cx("shrink-0 px-4 py-3 rounded-2xl font-extrabold border-2 transition", tab === t.id ? `${col.bg} text-white border-transparent shadow` : "bg-white border-slate-200 hover:border-slate-300")}
            >
              <span aria-hidden>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 animate-fade" key={tab}>
        {tab === "video" && <VideoLesson video={topic.video} onWatched={onWatched} />}

        {tab === "sunum" && <Presentation topic={topic} />}

        {tab === "anlatim" && (
          <article className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <section className="rounded-3xl bg-white p-6 border border-slate-200">
                <h2 className="text-2xl font-black">👋 Konuya Giriş</h2>
                <p className="mt-2 text-lg leading-relaxed">{content.lesson.intro}</p>
              </section>
              {content.lesson.sections.map((s, i) => (
                <section key={i} className="rounded-3xl bg-white p-6 border border-slate-200">
                  <h2 className={`text-xl font-black ${col.text}`}>{i + 1}. {s.heading}</h2>
                  <div className="mt-2 text-lg"><Markdown text={s.body} /></div>
                  {s.important && (
                    <div className="mt-3 rounded-2xl bg-yellow-50 border-2 border-yellow-300 p-4 font-semibold">⭐ <strong>Önemli:</strong> {s.important}</div>
                  )}
                </section>
              ))}
              <section className="rounded-3xl bg-white p-6 border border-slate-200">
                <h2 className="text-2xl font-black">🧮 Çözümlü Örnekler</h2>
                <div className="space-y-4 mt-3">
                  {content.lesson.examples.map((ex, i) => (
                    <div key={i} className="rounded-2xl bg-blue-50 p-4">
                      <p className="font-extrabold">Örnek {i + 1}: {ex.question}</p>
                      <ol className="list-decimal pl-6 mt-2 space-y-1">{ex.steps.map((s, k) => <li key={k}>{s}</li>)}</ol>
                      <p className="mt-2 font-black text-green-700">✔ Cevap: {ex.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
              <SelfCheck questions={content.lesson.selfCheck} answers={content.lesson.selfCheckAnswers} />
            </div>
            <aside className="space-y-6">
              <section className="rounded-3xl bg-green-50 border-2 border-green-200 p-5">
                <h2 className="text-lg font-black text-green-800">🎯 Öğrenme Hedeflerim</h2>
                <ul className="mt-2 space-y-2">{content.lesson.goals.map((g, i) => <li key={i} className="flex gap-2"><span>☑️</span>{g}</li>)}</ul>
              </section>
              <section className="rounded-3xl bg-orange-50 border-2 border-orange-200 p-5">
                <h2 className="text-lg font-black text-orange-800">🏠 Günlük Yaşamda</h2>
                <ul className="mt-2 space-y-2">{content.lesson.dailyLife.map((g, i) => <li key={i}>• {g}</li>)}</ul>
              </section>
              <section className="rounded-3xl bg-violet-50 border-2 border-violet-200 p-5">
                <h2 className="text-lg font-black text-violet-800">📌 Konu Özeti</h2>
                <ul className="mt-2 space-y-2">{content.lesson.summary.map((g, i) => <li key={i}>✔ {g}</li>)}</ul>
              </section>
              <section className="rounded-3xl bg-white border border-slate-200 p-5 text-sm">
                <h2 className="font-black">MEB Öğrenme Çıktıları</h2>
                <ul className="mt-2 space-y-2">
                  {topic.outcomes.map((o) => (
                    <li key={o.code + o.text}><strong>{o.code}</strong> {o.text}{o.verified === false && <em className="text-slate-500"> (doğrulanacak)</em>}</li>
                  ))}
                </ul>
              </section>
            </aside>
          </article>
        )}

        {tab === "etkinlik" && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap gap-2 items-center">
              <span className="font-bold">Tamamlanan etkinlikler:</span>
              {ACTIVITY_KINDS.map((k) => (
                <span key={k} className={cx("text-xs font-bold px-2 py-1 rounded-full", tp?.activities.includes(k) ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-500")}>
                  {tp?.activities.includes(k) ? "✓ " : ""}{k.replace("-", " ")}
                </span>
              ))}
            </div>
            <TrueFalse items={content.activities.trueFalse} onDone={onActivity} />
            <Matching pairs={content.activities.matching} onDone={onActivity} seed={topic.id} />
            <FillBlanks items={content.activities.fillBlanks} onDone={onActivity} />
            <WordSearch data={content.activities.wordSearch} onDone={onActivity} seed={topic.id} />
            <DragDrop data={content.activities.dragDrop} onDone={onActivity} seed={topic.id} />
            <Quiz items={content.activities.quiz} onDone={onActivity} />
          </div>
        )}

        {tab === "test" && (
          <div className="grid md:grid-cols-2 gap-6">
            <TestCard
              href={`/sinav/konu-tarama__${topic.id}`}
              title="Konu Tarama Testi"
              icon="🔍"
              count={counts.tarama}
              text="Kolay, orta, zor ve yeni nesil sorularla konuyu ne kadar öğrendiğini ölç."
              cls="from-blue-500 to-sky-400"
            />
            <TestCard
              href={`/sinav/konu-degerlendirme__${topic.id}`}
              title="Konu Sonu Değerlendirme"
              icon="🏁"
              count={counts.degerlendirme}
              text="%70 ve üzeri başarıyla konuyu tamamla ve rozet kazan!"
              cls="from-orange-500 to-amber-400"
            />
            <p className="md:col-span-2 text-sm text-slate-600">
              Testlerde süre sayacı vardır. Cevaplar ve çözümler testi bitirdikten sonra gösterilir.
            </p>
          </div>
        )}
      </div>

      {(topic.sources.length > 0 || topic.attachments.length > 0) && (
        <section className="mt-10 rounded-3xl bg-white border border-slate-200 p-6 text-sm">
          {topic.attachments.length > 0 && (
            <>
              <h2 className="font-black text-lg">📎 Ek Materyaller</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {topic.attachments.map((a) => (
                  <li key={a.id}><a href={a.url} target="_blank" rel="noreferrer" className="inline-block px-3 py-2 rounded-xl bg-blue-50 font-bold text-blue-700">{a.kind === "pdf" ? "📄" : a.kind === "sunum" ? "📊" : "📁"} {a.title}</a></li>
                ))}
              </ul>
            </>
          )}
          <h2 className="font-black text-lg mt-4">📚 Kaynaklar</h2>
          <ul className="mt-2 space-y-1">
            {topic.sources.map((s, i) => (
              <li key={i}>• {s.url ? <a className="underline text-blue-700" href={s.url} target="_blank" rel="noreferrer">{s.title}</a> : s.title}{s.note && ` – ${s.note}`}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function TestCard({ href, title, icon, count, text, cls }: { href: string; title: string; icon: string; count: number; text: string; cls: string }) {
  return (
    <div className={`rounded-3xl p-6 text-white bg-gradient-to-br ${cls}`}>
      <div className="text-5xl">{icon}</div>
      <h3 className="text-2xl font-black mt-2">{title}</h3>
      <p className="mt-1 text-white/90">{text}</p>
      <p className="mt-2 font-bold">{count} soru · ⏱ {Math.max(10, Math.ceil(count * 1.5))} dakika</p>
      {count > 0 ? (
        <Link href={href} className="inline-block mt-4 px-6 py-3 rounded-2xl bg-white text-slate-900 font-extrabold hover:scale-105 transition">Teste Başla →</Link>
      ) : (
        <p className="mt-4 font-bold bg-white/20 rounded-xl p-3">Bu test için henüz soru eklenmedi.</p>
      )}
    </div>
  );
}

function SelfCheck({ questions, answers }: { questions: string[]; answers: string[] }) {
  const [show, setShow] = useState<Record<number, boolean>>({});
  return (
    <section className="rounded-3xl bg-white p-6 border-2 border-dashed border-violet-300">
      <h2 className="text-2xl font-black">🧠 Kendini Dene</h2>
      <ol className="mt-3 space-y-3">
        {questions.map((q, i) => (
          <li key={i} className="rounded-2xl bg-violet-50 p-4">
            <p className="font-bold">{i + 1}. {q}</p>
            <button onClick={() => setShow((s) => ({ ...s, [i]: !s[i] }))} className="mt-2 text-sm font-bold text-violet-700 underline">
              {show[i] ? "Cevabı gizle" : "Cevabı göster"}
            </button>
            {show[i] && <p className="mt-1 font-black text-green-700">✔ {answers[i]}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}

function Presentation({ topic }: { topic: Topic }) {
  const content = topic.content!;
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const slide = content.slides[i];
  const kindCls = { info: "from-blue-500 to-violet-500", example: "from-green-500 to-teal-500", tip: "from-orange-500 to-amber-400", fun: "from-pink-500 to-violet-500" }[slide.kind ?? "info"];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setI((n) => Math.min(content.slides.length - 1, n + 1));
      if (e.key === "ArrowLeft") setI((n) => Math.max(0, n - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [content.slides.length]);

  return (
    <div className="space-y-8">
      <section aria-roledescription="sunum" aria-label="Görsel sunum">
        <div key={i} className={`aspect-video rounded-3xl bg-gradient-to-br ${kindCls} text-white p-8 md:p-14 flex flex-col justify-center shadow-lg animate-pop`}>
          <div className="text-6xl" aria-hidden>{slide.emoji}</div>
          <h2 className="text-3xl md:text-5xl font-black mt-3">{slide.title}</h2>
          <ul className="mt-4 space-y-2 text-xl md:text-3xl font-bold">
            {slide.bullets.map((b, k) => <li key={k} className="animate-fade" style={{ animationDelay: `${k * 120}ms` }}>{b}</li>)}
          </ul>
        </div>
        <div className="flex items-center justify-between mt-3">
          <button onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0} className="px-5 py-3 rounded-xl bg-white border-2 border-slate-200 font-bold disabled:opacity-40">← Önceki</button>
          <span className="font-bold text-slate-600">Slayt {i + 1} / {content.slides.length}</span>
          <button onClick={() => setI((n) => Math.min(content.slides.length - 1, n + 1))} disabled={i === content.slides.length - 1} className="px-5 py-3 rounded-xl bg-blue-600 text-white font-bold disabled:opacity-40">Sonraki →</button>
        </div>
      </section>

      <section className="rounded-3xl bg-white border border-slate-200 p-6">
        <h2 className="text-2xl font-black">🗺️ Kavram Haritası</h2>
        <div className="mt-6 flex flex-col items-center">
          <div className="px-6 py-4 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xl font-black shadow">{content.conceptMap.center}</div>
          <div className="w-1 h-6 bg-slate-300" aria-hidden />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {content.conceptMap.branches.map((b, k) => {
              const cols = ["border-blue-300 bg-blue-50", "border-orange-300 bg-orange-50", "border-green-300 bg-green-50", "border-violet-300 bg-violet-50"];
              return (
                <div key={k} className={`rounded-2xl border-2 p-4 ${cols[k % 4]}`}>
                  <div className="font-black text-lg">{b.label}</div>
                  <ul className="mt-2 space-y-1">{b.items.map((it, j) => <li key={j} className="bg-white rounded-lg px-2 py-1 font-semibold">{it}</li>)}</ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-black">🃏 Bilgi Kartları <span className="text-base font-bold text-slate-500">(çevirmek için dokun)</span></h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {content.infoCards.map((card, k) => (
            <button
              key={k}
              onClick={() => setFlipped((f) => ({ ...f, [k]: !f[k] }))}
              className={cx("min-h-40 rounded-3xl p-5 text-left font-bold shadow-sm border-2 transition", flipped[k] ? "bg-green-500 text-white border-green-500" : "bg-white border-slate-200 hover:-translate-y-0.5")}
              aria-pressed={!!flipped[k]}
            >
              <div className="text-4xl">{card.emoji}</div>
              <div className="mt-2 text-lg">{flipped[k] ? card.back : card.front}</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
