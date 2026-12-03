"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { AttemptResult, Difficulty, ExamType, PublicQuestion } from "@/lib/types";
import { cx, DIFFICULTY_CLASS, DIFFICULTY_LABEL } from "@/lib/ui";
import { today, touchTopic, useProgress } from "@/lib/progress-client";

interface StartData {
  exam: { id: string; title: string; type: ExamType; durationMin: number; gradeId: number };
  questions: PublicQuestion[];
  subjects: Record<string, { name: string; icon: string }>;
  token: string;
  startedAt: string;
}

interface Review {
  id: string;
  stem: string;
  options: string[];
  answer: number;
  given: number | null;
  explanation: string;
  outcomeCode: string;
  difficulty: Difficulty;
  topicId: string;
  subjectId: string;
}

interface GradeResponse {
  attempt: { id: string; examId: string; examTitle: string; examType: ExamType; durationSec: number; result: AttemptResult };
  review: Review[];
}

const LETTERS = ["A", "B", "C", "D", "E"];
const SAVE_KEY = (id: string) => `bb_exam_${id}`;

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function ExamRunner({ examId, title, description, durationMin, available, typeLabel }: { examId: string; title: string; description: string; durationMin: number; available: number; typeLabel: string }) {
  const [phase, setPhase] = useState<"intro" | "loading" | "running" | "submitting" | "done" | "error">("intro");
  const [data, setData] = useState<StartData | null>(null);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [current, setCurrent] = useState(0);
  const [remaining, setRemaining] = useState(durationMin * 60);
  const [result, setResult] = useState<GradeResponse | null>(null);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [resumable, setResumable] = useState(false);
  const { update } = useProgress();
  const submitting = useRef(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResumable(!!sessionStorage.getItem(SAVE_KEY(examId)));
    } catch {
      /* yok */
    }
  }, [examId]);

  async function start(resume = false) {
    if (resume) {
      try {
        const saved = JSON.parse(sessionStorage.getItem(SAVE_KEY(examId)) ?? "null") as { data: StartData; answers: Record<string, number | null>; current: number } | null;
        if (saved) {
          setData(saved.data);
          setAnswers(saved.answers);
          setCurrent(saved.current);
          const elapsed = Math.floor((Date.now() - new Date(saved.data.startedAt).getTime()) / 1000);
          setRemaining(Math.max(0, saved.data.exam.durationMin * 60 - elapsed));
          setPhase("running");
          return;
        }
      } catch {
        /* yeni başlat */
      }
    }
    setPhase("loading");
    const res = await fetch(`/api/exams/${encodeURIComponent(examId)}/start`, { method: "POST" });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error ?? "Sınav başlatılamadı.");
      setPhase("error");
      return;
    }
    setData(json);
    setAnswers({});
    setCurrent(0);
    setRemaining(json.exam.durationMin * 60);
    setPhase("running");
  }

  // Kaldığı yerden devam için oturumu sakla
  useEffect(() => {
    if (phase !== "running" || !data) return;
    try {
      sessionStorage.setItem(SAVE_KEY(examId), JSON.stringify({ data, answers, current }));
    } catch {
      /* yok */
    }
  }, [phase, data, answers, current, examId]);

  const submit = useCallback(async () => {
    if (!data || submitting.current) return;
    submitting.current = true;
    setPhase("submitting");
    const res = await fetch("/api/exams/grade", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: data.token, answers }),
    });
    const json = await res.json();
    submitting.current = false;
    if (!res.ok) {
      setError(json.error ?? "Sınav gönderilemedi.");
      setPhase("error");
      return;
    }
    try {
      sessionStorage.removeItem(SAVE_KEY(examId));
    } catch {
      /* yok */
    }
    const g = json as GradeResponse;
    setResult(g);
    setPhase("done");
    window.scrollTo({ top: 0, behavior: "smooth" });
    const topicTitles = new Map(g.attempt.result.byTopic.map((t) => [t.topicId, t.title]));
    update((p) => {
      p.attempts.unshift({
        id: g.attempt.id,
        examId: g.attempt.examId,
        title: g.attempt.examTitle,
        type: g.attempt.examType,
        date: new Date().toISOString(),
        percent: g.attempt.result.percent,
        correct: g.attempt.result.correct,
        total: g.attempt.result.total,
        weakTopics: g.attempt.result.weakTopics.map((w) => ({ topicId: w.topicId, title: topicTitles.get(w.topicId) ?? w.title })),
      });
      p.daily[today()] = (p.daily[today()] ?? 0) + 1;
      if (g.attempt.examType === "konu-degerlendirme" && g.attempt.result.percent >= 70) {
        const tid = g.attempt.result.byTopic[0]?.topicId;
        if (tid) touchTopic(p, tid, { completed: true });
      }
      return p;
    });
  }, [data, answers, examId, update]);

  useEffect(() => {
    if (phase !== "running") return;
    const t = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(t);
          submit();
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase, submit]);

  if (phase === "intro" || phase === "loading" || phase === "error") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="rounded-3xl bg-white border-2 border-slate-200 p-8 text-center">
          <div className="text-6xl">📝</div>
          <span className="inline-block mt-3 text-xs font-bold px-3 py-1 rounded-full bg-orange-100 text-orange-800">{typeLabel}</span>
          <h1 className="text-3xl font-black mt-2">{title}</h1>
          {description && <p className="text-slate-600 mt-2">{description}</p>}
          <div className="grid grid-cols-2 gap-4 mt-6 max-w-sm mx-auto">
            <div className="rounded-2xl bg-blue-50 p-4"><div className="text-2xl font-black text-blue-700">{available}</div><div className="text-sm font-bold">soru</div></div>
            <div className="rounded-2xl bg-orange-50 p-4"><div className="text-2xl font-black text-orange-600">{durationMin} dk</div><div className="text-sm font-bold">süre</div></div>
          </div>
          <ul className="text-left mt-6 space-y-1 text-slate-700 max-w-md mx-auto">
            <li>⏱ Süre bitince sınav otomatik olarak tamamlanır.</li>
            <li>↔️ Sorular arasında serbestçe gezinebilir, boş bırakabilirsin.</li>
            <li>🔒 Cevaplar ve çözümler sınavı bitirdikten sonra gösterilir.</li>
          </ul>
          {phase === "error" && <p className="mt-4 font-bold text-rose-600">{error}</p>}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {resumable && (
              <button onClick={() => start(true)} className="px-6 py-4 rounded-2xl bg-orange-500 text-white font-extrabold text-lg">Kaldığım yerden devam et</button>
            )}
            <button disabled={phase === "loading" || available === 0} onClick={() => start(false)} className="px-8 py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-lg disabled:opacity-50 hover:scale-105 transition">
              {phase === "loading" ? "Hazırlanıyor…" : resumable ? "Yeniden başlat" : "Sınavı Başlat ▶"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "done" && result) return <ResultView data={data!} result={result} onRetry={() => { setResult(null); setPhase("intro"); setResumable(false); }} />;

  const q = data!.questions[current];
  const total = data!.questions.length;
  const answeredCount = Object.values(answers).filter((v) => v !== null && v !== undefined).length;
  const blanks = data!.questions.map((x, i) => (answers[x.id] === undefined || answers[x.id] === null ? i : -1)).filter((i) => i >= 0);
  const subj = data!.subjects[q.subjectId];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="sticky top-16 z-30 bg-slate-50/95 backdrop-blur py-3 flex flex-wrap items-center gap-3 border-b border-slate-200">
        <h1 className="font-black text-lg flex-1 min-w-48 truncate">{data!.exam.title}</h1>
        <div className={cx("px-4 py-2 rounded-xl font-black text-lg tabular-nums", remaining < 60 ? "bg-rose-500 text-white animate-pulse" : remaining < 300 ? "bg-orange-100 text-orange-700" : "bg-blue-100 text-blue-800")} role="timer" aria-live="off" aria-label="Kalan süre">
          ⏱ {fmt(remaining)}
        </div>
        <div className="px-3 py-2 rounded-xl bg-white border font-bold">✅ {answeredCount}/{total}</div>
        <button onClick={() => setConfirm(true)} className="px-5 py-2 rounded-xl bg-green-600 text-white font-extrabold">Sınavı Bitir</button>
      </div>

      <div className="grid lg:grid-cols-[1fr_280px] gap-6 mt-6">
        <section className="rounded-3xl bg-white border-2 border-slate-200 p-6 md:p-8" aria-live="polite">
          <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
            <span className="px-3 py-1 rounded-full bg-slate-900 text-white">Soru {current + 1}/{total}</span>
            {subj && <span className="px-3 py-1 rounded-full bg-slate-100">{subj.icon} {subj.name}</span>}
            <span className={cx("px-3 py-1 rounded-full", DIFFICULTY_CLASS[q.difficulty])}>{DIFFICULTY_LABEL[q.difficulty]}</span>
          </div>
          <p className="text-xl md:text-2xl font-bold mt-5 leading-relaxed whitespace-pre-line">{q.stem}</p>
          <div className="grid gap-3 mt-6" role="radiogroup" aria-label="Seçenekler">
            {q.options.map((o, k) => {
              const sel = answers[q.id] === k;
              return (
                <button
                  key={k}
                  role="radio"
                  aria-checked={sel}
                  onClick={() => setAnswers((a) => ({ ...a, [q.id]: sel ? null : k }))}
                  className={cx("flex items-center gap-4 text-left p-4 rounded-2xl border-2 text-lg font-bold transition", sel ? "border-blue-600 bg-blue-50" : "border-slate-200 hover:border-blue-300 bg-white")}
                >
                  <span className={cx("w-10 h-10 shrink-0 rounded-xl flex items-center justify-center font-black", sel ? "bg-blue-600 text-white" : "bg-slate-100")}>{LETTERS[k]}</span>
                  {o}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-500 mt-3">İşaretlediğin seçeneğe tekrar dokunursan cevabın silinir (boş bırakılır).</p>
          <div className="flex justify-between mt-6">
            <button onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0} className="px-6 py-3 rounded-2xl bg-white border-2 border-slate-300 font-extrabold disabled:opacity-40">← Önceki</button>
            {current < total - 1 ? (
              <button onClick={() => setCurrent((c) => Math.min(total - 1, c + 1))} className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-extrabold">Sonraki →</button>
            ) : (
              <button onClick={() => setConfirm(true)} className="px-6 py-3 rounded-2xl bg-green-600 text-white font-extrabold">Bitir ✓</button>
            )}
          </div>
        </section>

        <aside className="rounded-3xl bg-white border-2 border-slate-200 p-5 h-fit lg:sticky lg:top-36">
          <h2 className="font-black">Soru Haritası</h2>
          <div className="grid grid-cols-5 gap-2 mt-3">
            {data!.questions.map((x, i) => {
              const ans = answers[x.id] !== undefined && answers[x.id] !== null;
              return (
                <button
                  key={x.id}
                  onClick={() => setCurrent(i)}
                  className={cx("aspect-square rounded-xl font-black text-sm border-2", i === current ? "border-slate-900" : "border-transparent", ans ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600")}
                  aria-label={`Soru ${i + 1}${ans ? ", cevaplandı" : ", boş"}`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <div className="flex gap-3 text-xs font-bold mt-3">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-600" /> Cevaplı</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-slate-200" /> Boş</span>
          </div>
          {blanks.length > 0 && <p className="text-sm mt-3 text-orange-700 font-bold">Boş sorular: {blanks.map((i) => i + 1).join(", ")}</p>}
        </aside>
      </div>

      {confirm && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="bitir-baslik">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full animate-pop">
            <h2 id="bitir-baslik" className="text-2xl font-black">Sınavı bitirmek istiyor musun?</h2>
            {blanks.length > 0 ? (
              <p className="mt-2 text-orange-700 font-bold">{blanks.length} soru boş: {blanks.map((i) => i + 1).join(", ")}</p>
            ) : (
              <p className="mt-2 text-green-700 font-bold">Tüm soruları cevapladın. 👏</p>
            )}
            <div className="flex gap-3 mt-6">
              <button onClick={() => setConfirm(false)} className="flex-1 px-4 py-3 rounded-2xl bg-slate-100 font-extrabold">Geri dön</button>
              <button onClick={() => { setConfirm(false); submit(); }} className="flex-1 px-4 py-3 rounded-2xl bg-green-600 text-white font-extrabold">Bitir</button>
            </div>
          </div>
        </div>
      )}
      {phase === "submitting" && (
        <div className="fixed inset-0 z-50 bg-white/70 flex items-center justify-center text-2xl font-black">Puanlanıyor… ⏳</div>
      )}
    </div>
  );
}

function ResultView({ data, result, onRetry }: { data: StartData; result: GradeResponse; onRetry: () => void }) {
  const r = result.attempt.result;
  const [filter, setFilter] = useState<"hepsi" | "yanlis" | "bos">("hepsi");
  const medal = r.percent >= 85 ? "🏆" : r.percent >= 70 ? "🥇" : r.percent >= 50 ? "👍" : "💪";
  const msg = r.percent >= 85 ? "Muhteşem! Konuya çok hâkimsin." : r.percent >= 70 ? "Çok iyi! Küçük eksiklerini tamamla." : r.percent >= 50 ? "İyi gidiyorsun, tekrar ederek daha da iyi olacaksın." : "Pes etmek yok! Önerilen konuları tekrar edip yeniden dene.";
  const list = result.review.filter((q) => (filter === "yanlis" ? q.given !== null && q.given !== q.answer : filter === "bos" ? q.given === null : true));
  const idx = new Map(result.review.map((q, i) => [q.id, i]));

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <section className="rounded-3xl p-8 text-white bg-gradient-to-br from-blue-600 to-violet-600 text-center animate-pop">
        <div className="text-7xl">{medal}</div>
        <h1 className="text-3xl font-black mt-2">{data.exam.title}</h1>
        <p className="text-6xl font-black mt-3">%{r.percent}</p>
        <p className="mt-2 text-lg font-bold text-white/90">{msg}</p>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6" aria-label="Sonuç özeti">
        {[
          ["Toplam", r.total, "bg-slate-100 text-slate-800"],
          ["Doğru", r.correct, "bg-green-100 text-green-800"],
          ["Yanlış", r.wrong, "bg-rose-100 text-rose-800"],
          ["Boş", r.blank, "bg-yellow-100 text-yellow-800"],
          ["Süre", fmt(result.attempt.durationSec), "bg-blue-100 text-blue-800"],
        ].map(([label, n, cls]) => (
          <div key={label as string} className={`rounded-2xl p-4 text-center ${cls}`}>
            <div className="text-3xl font-black">{n}</div>
            <div className="font-bold">{label}</div>
          </div>
        ))}
      </section>

      <section className="grid md:grid-cols-2 gap-6 mt-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-6">
          <h2 className="text-xl font-black">📊 Ders Bazında Başarı</h2>
          <ul className="mt-4 space-y-3">
            {r.bySubject.map((s) => (
              <li key={s.subjectId}>
                <div className="flex justify-between font-bold"><span>{data.subjects[s.subjectId]?.icon} {s.name}</span><span>{s.correct}/{s.total} · %{s.percent}</span></div>
                <div className="h-3 bg-slate-100 rounded-full mt-1 overflow-hidden"><div className={cx("h-full", s.percent >= 70 ? "bg-green-500" : s.percent >= 50 ? "bg-yellow-400" : "bg-rose-500")} style={{ width: `${s.percent}%` }} /></div>
              </li>
            ))}
          </ul>
          <h3 className="font-black mt-6">Konu bazında</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {r.byTopic.map((t) => (
              <li key={t.topicId} className="flex justify-between gap-3"><span>{t.title}</span><span className="font-bold shrink-0">{t.correct}/{t.total} · %{t.percent}</span></li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-white border border-slate-200 p-6">
          <h2 className="text-xl font-black">🎯 Eksik Konular ve Tekrar Önerisi</h2>
          {r.weakTopics.length ? (
            <ul className="mt-4 space-y-3">
              {r.weakTopics.map((w) => (
                <li key={w.topicId} className="rounded-2xl bg-rose-50 border border-rose-200 p-4">
                  <div className="font-extrabold">{w.title}</div>
                  <div className="text-sm text-rose-700 font-bold">Başarı: %{w.percent}</div>
                  <div className="flex gap-2 mt-2 text-sm">
                    <Link href={`/konu/${w.topicId}?sekme=anlatim`} className="px-3 py-1 rounded-lg bg-white border font-bold">📖 Konuyu tekrar et</Link>
                    <Link href={`/konu/${w.topicId}?sekme=etkinlik`} className="px-3 py-1 rounded-lg bg-white border font-bold">🎮 Etkinlik yap</Link>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 font-bold text-green-700">Harika! Bu sınavda %70'in altında kalan konun yok. 🎉</p>
          )}
          <div className="flex flex-wrap gap-3 mt-6">
            <button onClick={onRetry} className="px-5 py-3 rounded-2xl bg-blue-600 text-white font-extrabold">Tekrar Çöz</button>
            <Link href="/panel" className="px-5 py-3 rounded-2xl bg-slate-100 font-extrabold">Panelime Git</Link>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-2xl font-black mr-auto">🔑 Cevap Anahtarı ve Çözümler</h2>
          {(["hepsi", "yanlis", "bos"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={cx("px-4 py-2 rounded-xl font-bold", filter === f ? "bg-slate-900 text-white" : "bg-white border")}>
              {f === "hepsi" ? "Tümü" : f === "yanlis" ? "Yanlışlarım" : "Boşlarım"}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-4" aria-label="Cevap anahtarı">
          {result.review.map((q, i) => (
            <span key={q.id} className={cx("px-2 py-1 rounded-lg text-sm font-bold", q.given === null ? "bg-yellow-100" : q.given === q.answer ? "bg-green-100" : "bg-rose-100")}>
              {i + 1}-{LETTERS[q.answer]}
            </span>
          ))}
        </div>
        <ol className="space-y-4 mt-4">
          {list.map((q) => {
            const i = idx.get(q.id)!;
            const status = q.given === null ? "Boş" : q.given === q.answer ? "Doğru" : "Yanlış";
            return (
              <li key={q.id} className={cx("rounded-3xl bg-white border-2 p-5", status === "Doğru" ? "border-green-300" : status === "Yanlış" ? "border-rose-300" : "border-yellow-300")}>
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  <span className="px-2 py-1 rounded-full bg-slate-900 text-white">Soru {i + 1}</span>
                  <span className={cx("px-2 py-1 rounded-full", status === "Doğru" ? "bg-green-100 text-green-800" : status === "Yanlış" ? "bg-rose-100 text-rose-800" : "bg-yellow-100 text-yellow-800")}>{status}</span>
                  <span className={cx("px-2 py-1 rounded-full", DIFFICULTY_CLASS[q.difficulty])}>{DIFFICULTY_LABEL[q.difficulty]}</span>
                  <span className="px-2 py-1 rounded-full bg-slate-100">Kazanım: {q.outcomeCode}</span>
                </div>
                <p className="font-bold text-lg mt-3 whitespace-pre-line">{q.stem}</p>
                <ul className="grid sm:grid-cols-2 gap-2 mt-3">
                  {q.options.map((o, k) => (
                    <li key={k} className={cx("p-3 rounded-xl border-2 font-semibold", k === q.answer ? "border-green-500 bg-green-50" : k === q.given ? "border-rose-400 bg-rose-50" : "border-slate-100")}>
                      <strong>{LETTERS[k]})</strong> {o} {k === q.answer && "✔"} {k === q.given && k !== q.answer && "✘ (senin cevabın)"}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 rounded-xl bg-blue-50 p-3"><strong>💡 Çözüm:</strong> {q.explanation}</p>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
