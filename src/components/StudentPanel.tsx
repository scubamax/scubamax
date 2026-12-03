"use client";
import Link from "next/link";
import { useMemo } from "react";
import { today, useProgress } from "@/lib/progress-client";
import type { ProgressData } from "@/lib/types";
import { cx } from "@/lib/ui";

interface TopicLite {
  id: string;
  title: string;
  gradeId: number;
  subjectId: string;
}
interface SubjectLite {
  id: string;
  name: string;
  icon: string;
  gradeId: number;
}

function badges(p: ProgressData) {
  const topics = Object.values(p.topics);
  const acts = topics.reduce((s, t) => s + t.activities.length, 0);
  return [
    { icon: "👣", name: "İlk Adım", desc: "İlk konunu açtın", ok: topics.length >= 1 },
    { icon: "🎬", name: "Video Kâşifi", desc: "3 ders videosu izle", ok: topics.filter((t) => t.video).length >= 3 },
    { icon: "🎮", name: "Etkinlik Ustası", desc: "10 etkinlik tamamla", ok: acts >= 10 },
    { icon: "⚔️", name: "Sınav Savaşçısı", desc: "5 sınav/test çöz", ok: p.attempts.length >= 5 },
    { icon: "🌟", name: "Yıldız Öğrenci", desc: "Bir sınavda %90 ve üzeri al", ok: p.attempts.some((a) => a.percent >= 90) },
    { icon: "🏰", name: "Konu Fatihi", desc: "3 konuyu tamamla", ok: topics.filter((t) => t.completed).length >= 3 },
    { icon: "🎯", name: "Hedef Avcısı", desc: "Günlük hedefini tuttur", ok: Object.values(p.daily).some((n) => n >= p.dailyGoal) },
  ];
}

export function StudentPanel({ topics, subjects, userName, userGrade }: { topics: TopicLite[]; subjects: SubjectLite[]; userName: string | null; userGrade: number | null }) {
  const { progress, update, loggedIn, ready } = useProgress();
  const grade = progress.gradeId ?? userGrade ?? null;
  const gradeTopics = topics.filter((t) => !grade || t.gradeId === grade);
  const subj = new Map(subjects.map((s) => [s.id, s]));
  const tmap = useMemo(() => new Map(topics.map((t) => [t.id, t])), [topics]);

  const stats = useMemo(() => {
    const entries = Object.entries(progress.topics).filter(([id]) => tmap.has(id));
    const completed = entries.filter(([, t]) => t.completed).map(([id]) => id);
    const videos = entries.filter(([, t]) => t.video).map(([id]) => id);
    const done = gradeTopics.filter((t) => progress.topics[t.id]?.completed).length;
    const pct = gradeTopics.length ? Math.round((done / gradeTopics.length) * 100) : 0;
    const weak = new Map<string, string>();
    // En son sınavlardaki zayıf konular (sonradan tamamlanan konular hariç)
    for (const a of progress.attempts.slice(0, 15)) for (const w of a.weakTopics) if (!progress.topics[w.topicId]?.completed) weak.set(w.topicId, w.title);
    return { completed, videos, pct, weak: [...weak.entries()] };
  }, [progress, gradeTopics, tmap]);

  if (!ready) return <div className="mx-auto max-w-6xl px-4 py-16 text-center font-bold">Yükleniyor…</div>;

  const todayCount = progress.daily[today()] ?? 0;
  const goalPct = Math.min(100, Math.round((todayCount / progress.dailyGoal) * 100));
  const last = progress.lastTopicId ? tmap.get(progress.lastTopicId) : null;
  const recent = progress.attempts.slice(0, 10).reverse();
  const b = badges(progress);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="rounded-3xl p-6 md:p-8 bg-gradient-to-br from-blue-600 to-violet-600 text-white flex flex-wrap items-center gap-6">
        <div className="text-6xl">🧒</div>
        <div className="flex-1 min-w-60">
          <h1 className="text-3xl font-black">Merhaba{userName ? `, ${userName}` : ""}!</h1>
          <p className="text-white/90 mt-1">
            {loggedIn ? "İlerlemen hesabına kaydediliyor; başka cihazdan da kaldığın yerden devam edebilirsin." : "Misafir olarak çalışıyorsun. İlerlemen bu tarayıcıda saklanır. Hesabın varsa giriş yap."}
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className="font-bold">Sınıfım:</span>
            {[3, 4].map((g) => (
              <button key={g} onClick={() => update((p) => ({ ...p, gradeId: g }))} className={cx("px-4 py-2 rounded-xl font-extrabold", grade === g ? "bg-yellow-300 text-violet-900" : "bg-white/20")}>
                {g}. Sınıf
              </button>
            ))}
          </div>
        </div>
        <div className="bg-white/15 rounded-3xl p-5 text-center min-w-44">
          <div className="text-sm font-bold">Öğrenme ilerlemem</div>
          <div className="text-4xl font-black">%{stats.pct}</div>
          <div className="text-xs text-white/80">{grade ? `${grade}. sınıf hazır konuları` : "tüm konular"}</div>
        </div>
      </header>

      {last && (
        <Link href={`/konu/${last.id}`} className="mt-6 flex items-center justify-between gap-4 rounded-3xl bg-yellow-300 p-5 font-extrabold hover:scale-[1.01] transition">
          <span>▶ Kaldığın yerden devam et: {subj.get(last.subjectId)?.icon} {last.title}</span>
          <span>→</span>
        </Link>
      )}

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <StatBox icon="✅" n={stats.completed.length} label="Tamamlanan konu" />
        <StatBox icon="🎬" n={stats.videos.length} label="İzlenen ders videosu" />
        <StatBox icon="📝" n={progress.attempts.length} label="Çözülen test/sınav" />
        <StatBox icon="🏅" n={b.filter((x) => x.ok).length} label="Kazanılan rozet" />
      </section>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <section className="rounded-3xl bg-white border border-slate-200 p-6">
          <h2 className="text-xl font-black">🎯 Günlük Çalışma Hedefi</h2>
          <p className="text-slate-600 text-sm mt-1">Bugün tamamladığın etkinlik ve testler</p>
          <div className="flex items-end gap-2 mt-4">
            <span className="text-4xl font-black text-blue-700">{todayCount}</span>
            <span className="font-bold text-slate-500 mb-1">/ {progress.dailyGoal}</span>
          </div>
          <div className="h-4 bg-slate-100 rounded-full mt-2 overflow-hidden"><div className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all" style={{ width: `${goalPct}%` }} /></div>
          {goalPct >= 100 && <p className="mt-2 font-bold text-green-700">Bugünkü hedefini tamamladın! 🎉</p>}
          <label className="flex items-center gap-2 mt-4 text-sm font-bold">
            Hedefim:
            <select value={progress.dailyGoal} onChange={(e) => update((p) => ({ ...p, dailyGoal: Number(e.target.value) }))} className="border-2 rounded-xl px-2 py-1">
              {[2, 3, 5, 8, 10].map((n) => <option key={n} value={n}>{n} çalışma</option>)}
            </select>
          </label>
        </section>

        <section className="lg:col-span-2 rounded-3xl bg-white border border-slate-200 p-6">
          <h2 className="text-xl font-black">📈 Başarı Grafiğim</h2>
          {recent.length ? (
            <div className="mt-4">
              <svg viewBox={`0 0 ${recent.length * 60 + 40} 220`} className="w-full h-56" role="img" aria-label="Son sınav başarı yüzdeleri">
                {[0, 50, 100].map((y) => (
                  <g key={y}>
                    <line x1="30" x2={recent.length * 60 + 40} y1={190 - y * 1.7} y2={190 - y * 1.7} stroke="#e2e8f0" />
                    <text x="0" y={194 - y * 1.7} fontSize="11" fill="#64748b">%{y}</text>
                  </g>
                ))}
                {recent.map((a, i) => {
                  const h = a.percent * 1.7;
                  const fill = a.percent >= 70 ? "#22c55e" : a.percent >= 50 ? "#facc15" : "#f43f5e";
                  return (
                    <g key={a.id}>
                      <rect x={40 + i * 60} y={190 - h} width="36" height={h} rx="8" fill={fill}>
                        <title>{a.title}: %{a.percent}</title>
                      </rect>
                      <text x={58 + i * 60} y={184 - h} textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e293b">%{a.percent}</text>
                      <text x={58 + i * 60} y="208" textAnchor="middle" fontSize="10" fill="#64748b">{new Date(a.date).toLocaleDateString("tr-TR", { day: "2-digit", month: "2-digit" })}</text>
                    </g>
                  );
                })}
              </svg>
            </div>
          ) : (
            <p className="text-slate-600 mt-3">Henüz sınav çözmedin. <Link href="/sinavlar" className="font-bold text-blue-700 underline">Bir sınav seç</Link> ve grafiğin oluşsun!</p>
          )}
        </section>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <section className="rounded-3xl bg-white border border-slate-200 p-6">
          <h2 className="text-xl font-black">🧩 Eksik Olduğum Konular</h2>
          {stats.weak.length ? (
            <ul className="mt-3 space-y-2">
              {stats.weak.map(([id, title]) => (
                <li key={id} className="flex items-center justify-between gap-2 rounded-2xl bg-rose-50 p-3">
                  <span className="font-bold">{title}</span>
                  <Link href={`/konu/${id}?sekme=anlatim`} className="px-3 py-1 rounded-lg bg-white border font-bold text-sm shrink-0">Tekrar et →</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-600 mt-3">Sınav çözdükçe %70'in altında kaldığın konular burada listelenir.</p>
          )}
        </section>
        <section className="rounded-3xl bg-white border border-slate-200 p-6">
          <h2 className="text-xl font-black">📋 Sınav Sonuçlarım</h2>
          {progress.attempts.length ? (
            <ul className="mt-3 divide-y">
              {progress.attempts.slice(0, 8).map((a) => (
                <li key={a.id} className="py-2 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold">{a.title}</div>
                    <div className="text-xs text-slate-500">{new Date(a.date).toLocaleString("tr-TR")} · {a.correct}/{a.total} doğru</div>
                  </div>
                  <span className={cx("px-3 py-1 rounded-full font-black text-sm", a.percent >= 70 ? "bg-green-100 text-green-800" : a.percent >= 50 ? "bg-yellow-100 text-yellow-800" : "bg-rose-100 text-rose-800")}>%{a.percent}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-600 mt-3">Henüz sonuç yok.</p>
          )}
        </section>
      </div>

      <section className="rounded-3xl bg-white border border-slate-200 p-6 mt-6">
        <h2 className="text-xl font-black">🏅 Rozetlerim</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mt-4">
          {b.map((x) => (
            <div key={x.name} className={cx("rounded-2xl p-4 text-center border-2", x.ok ? "bg-yellow-50 border-yellow-300" : "bg-slate-50 border-slate-200 opacity-60 grayscale")}>
              <div className="text-4xl">{x.icon}</div>
              <div className="font-extrabold text-sm mt-1">{x.name}</div>
              <div className="text-xs text-slate-500">{x.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-white border border-slate-200 p-6 mt-6">
        <h2 className="text-xl font-black">📚 Konularım</h2>
        <ul className="grid md:grid-cols-2 gap-3 mt-4">
          {gradeTopics.map((t) => {
            const p = progress.topics[t.id];
            const steps = [p?.video, p?.sections.includes("sunum"), p?.sections.includes("anlatim"), (p?.activities.length ?? 0) >= 3, p?.completed].filter(Boolean).length;
            return (
              <li key={t.id}>
                <Link href={`/konu/${t.id}`} className="flex items-center gap-3 rounded-2xl border-2 border-slate-100 p-3 hover:border-blue-300">
                  <span className="text-2xl">{subj.get(t.subjectId)?.icon}</span>
                  <span className="flex-1">
                    <span className="font-bold block">{t.title}</span>
                    <span className="block h-2 bg-slate-100 rounded-full mt-1 overflow-hidden"><span className="block h-full bg-blue-500" style={{ width: `${steps * 20}%` }} /></span>
                  </span>
                  {p?.completed && <span className="text-green-600 font-black">✓</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

function StatBox({ icon, n, label }: { icon: string; n: number; label: string }) {
  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-5">
      <div className="text-3xl">{icon}</div>
      <div className="text-3xl font-black mt-1">{n}</div>
      <div className="text-sm font-bold text-slate-600">{label}</div>
    </div>
  );
}
