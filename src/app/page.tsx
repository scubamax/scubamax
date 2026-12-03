import Link from "next/link";
import { getCatalog, gradeView, sortBy } from "@/lib/data";
import { getStore } from "@/lib/store";
import { color } from "@/lib/ui";
import { EXAM_TYPE_LABELS } from "@/lib/exam";

export const dynamic = "force-dynamic";

export default async function Home() {
  const c = await getCatalog();
  const store = getStore();
  const [views, attempts] = await Promise.all([store.getViews(), store.listAttempts({ limit: 500 })]);
  const published = c.topics.filter((t) => t.status === "published");
  const subjName = new Map(c.subjects.map((s) => [s.id, s]));
  const popular = [...published].sort((a, b) => (views[b.id] ?? 0) - (views[a.id] ?? 0)).slice(0, 4);
  const newest = [...published].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 4);
  const withVideo = published.filter((t) => t.video.url || t.video.scenes.length).slice(0, 4);
  const avg = attempts.length ? Math.round(attempts.reduce((s, a) => s + a.result.percent, 0) / attempts.length) : null;
  const exams = sortBy(c.exams.filter((e) => e.published)).slice(0, 4);

  return (
    <div>
      {/* 1. Karşılama */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-violet-600 to-fuchsia-500 text-white">
        <div className="absolute inset-0 opacity-20 pointer-events-none" aria-hidden>
          <span className="absolute top-8 left-[8%] text-6xl animate-float">➕</span>
          <span className="absolute top-24 right-[10%] text-6xl animate-float [animation-delay:1s]">🔬</span>
          <span className="absolute bottom-10 left-[30%] text-5xl animate-float [animation-delay:2s]">📚</span>
          <span className="absolute bottom-6 right-[30%] text-5xl animate-float [animation-delay:3s]">🌍</span>
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div className="animate-fade">
            <p className="inline-block bg-white/20 rounded-full px-4 py-1 font-bold text-sm mb-4">3. ve 4. Sınıf · MEB Programına Uygun</p>
            <h1 className="text-4xl md:text-5xl font-black leading-tight">
              Öğren, eğlen, <span className="text-yellow-300">başar!</span>
            </h1>
            <p className="mt-4 text-lg text-white/90 max-w-xl">
              Animasyonlu ders anlatımları, renkli sunumlar, eğlenceli etkinlikler ve gerçek sınav deneyimi bir arada. Kaldığın yerden devam et, eksiklerini gör, rozetleri topla!
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sinif/3" className="px-6 py-4 rounded-2xl bg-white text-blue-700 font-extrabold text-lg shadow-lg hover:scale-105 transition">
                3. Sınıf →
              </Link>
              <Link href="/sinif/4" className="px-6 py-4 rounded-2xl bg-yellow-300 text-violet-900 font-extrabold text-lg shadow-lg hover:scale-105 transition">
                4. Sınıf →
              </Link>
              <Link href="/sinavlar" className="px-6 py-4 rounded-2xl bg-white/15 border-2 border-white/40 font-extrabold text-lg hover:bg-white/25 transition">
                Deneme Sınavları
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 animate-pop">
            {[
              ["📚", published.length, "hazır konu"],
              ["❓", c.questions.length, "özgün soru"],
              ["📝", c.exams.filter((e) => e.published).length + published.length * 2, "sınav ve test"],
              ["🎮", published.length * 6, "interaktif etkinlik"],
            ].map(([icon, n, label]) => (
              <div key={label as string} className="bg-white/15 backdrop-blur rounded-3xl p-5 border border-white/20">
                <div className="text-3xl">{icon}</div>
                <div className="text-3xl font-black mt-2">{n}</div>
                <div className="font-bold text-white/85">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        {/* 2-3. Sınıf bölümleri ve ders kategorileri */}
        <section className="mt-14 grid md:grid-cols-2 gap-6" aria-label="Sınıflar">
          {c.grades.map((g) => {
            const gv = gradeView(c, g.id)!;
            const col = color(g.color);
            return (
              <div key={g.id} className={`rounded-3xl p-6 bg-white shadow-sm border-2 ${col.border}`}>
                <div className="flex items-center justify-between">
                  <h2 className={`text-2xl font-black ${col.text}`}>{g.name}</h2>
                  <Link href={`/sinif/${g.id}`} className={`px-4 py-2 rounded-xl ${col.bg} text-white font-bold`}>Tümü →</Link>
                </div>
                <p className="text-slate-600 mt-1">{g.description}</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5">
                  {gv.subjects.map((s) => {
                    const sc = color(s.color);
                    return (
                      <Link key={s.id} href={`/sinif/${g.id}/${s.id}`} className={`rounded-2xl p-3 ${sc.soft} hover:scale-[1.03] transition border ${sc.border}`}>
                        <div className="text-3xl">{s.icon}</div>
                        <div className={`font-extrabold leading-tight mt-1 ${sc.text}`}>{s.name}</div>
                        <div className="text-xs text-slate-500 mt-1">{s.publishedCount}/{s.topicCount} konu hazır</div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>

        {/* Video dersler */}
        <HomeSection title="🎬 Video Dersler" subtitle="Öğretmen anlatımlı, sesli ve animasyonlu konu anlatımları">
          {withVideo.map((t) => (
            <TopicCard key={t.id} href={`/konu/${t.id}?sekme=video`} title={t.title} subject={subjName.get(t.subjectId)} badge={t.video.url ? "Video" : "Animasyonlu anlatım"} />
          ))}
        </HomeSection>

        {/* En çok çalışılan */}
        <HomeSection title="🔥 En Çok Çalışılan Konular" subtitle="Öğrencilerin en çok açtığı konular">
          {popular.map((t) => (
            <TopicCard key={t.id} href={`/konu/${t.id}`} title={t.title} subject={subjName.get(t.subjectId)} badge={`${views[t.id] ?? 0} ziyaret`} />
          ))}
        </HomeSection>

        {/* Yeni eklenen */}
        <HomeSection title="✨ Yeni Eklenen İçerikler" subtitle="Son güncellenen konular">
          {newest.map((t) => (
            <TopicCard key={t.id} href={`/konu/${t.id}`} title={t.title} subject={subjName.get(t.subjectId)} badge={new Date(t.updatedAt).toLocaleDateString("tr-TR")} />
          ))}
        </HomeSection>

        {/* Deneme sınavları */}
        <HomeSection title="📝 Deneme Sınavları" subtitle="Süreli, otomatik puanlanan, eksik konu raporu veren sınavlar" more="/sinavlar">
          {exams.map((e) => (
            <Link key={e.id} href={`/sinav/${e.id}`} className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200 hover:shadow-md hover:-translate-y-0.5 transition">
              <span className="text-xs font-bold px-2 py-1 rounded-full bg-orange-100 text-orange-800">{EXAM_TYPE_LABELS[e.type]}</span>
              <div className="font-extrabold mt-2">{e.title}</div>
              <div className="text-sm text-slate-500 mt-1">⏱ {e.durationMin} dk · {e.gradeId}. sınıf</div>
            </Link>
          ))}
        </HomeSection>

        {/* Eğlenceli etkinlikler */}
        <section className="mt-14 rounded-3xl bg-gradient-to-r from-yellow-300 to-orange-400 p-8 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-3xl font-black text-slate-900">🎮 Eğlenceli Etkinlikler</h2>
            <p className="mt-2 text-slate-800 font-semibold">
              Her konuda doğru-yanlış, eşleştirme, boşluk doldurma, kelime bulmaca, sürükle-bırak ve bilgi yarışması seni bekliyor.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {published.slice(0, 5).map((t) => (
              <Link key={t.id} href={`/konu/${t.id}?sekme=etkinlik`} className="px-4 py-3 rounded-2xl bg-white font-bold shadow hover:scale-105 transition">
                {subjName.get(t.subjectId)?.icon} {t.title}
              </Link>
            ))}
          </div>
        </section>

        {/* Öğrenci başarı alanı */}
        <section className="mt-14 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-3xl bg-white p-6 border border-slate-200">
            <h2 className="text-2xl font-black">🏆 Öğrenci Başarı Alanı</h2>
            {attempts.length ? (
              <div className="grid grid-cols-3 gap-4 mt-4 text-center">
                <Stat n={attempts.length} label="çözülen sınav" />
                <Stat n={`%${avg}`} label="ortalama başarı" />
                <Stat n={attempts.filter((a) => a.result.percent >= 85).length} label="%85 üzeri sonuç" />
              </div>
            ) : (
              <p className="text-slate-600 mt-3">Henüz sınav sonucu yok. İlk sınavı sen çöz, bu alanda başarılar görünmeye başlasın!</p>
            )}
            <p className="text-xs text-slate-500 mt-4">Bu alanda kişisel bilgi gösterilmez; yalnızca toplam istatistikler yer alır.</p>
          </div>
          <div className="rounded-3xl bg-violet-600 text-white p-6">
            <h2 className="text-2xl font-black">👨‍👩‍👧 Veli ve Öğretmenler</h2>
            <p className="mt-2 text-white/90">Öğrenci hesabı açma, gelişim takibi, veri gizliliği ve içerik yönetimi hakkında bilgi alın.</p>
            <Link href="/veli-ogretmen" className="inline-block mt-4 px-5 py-3 rounded-2xl bg-white text-violet-700 font-extrabold">Bilgilendirme →</Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function HomeSection({ title, subtitle, more, children }: { title: string; subtitle: string; more?: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-black">{title}</h2>
          <p className="text-slate-600">{subtitle}</p>
        </div>
        {more && <Link href={more} className="font-bold text-blue-700 shrink-0">Tümü →</Link>}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">{children}</div>
    </section>
  );
}

function TopicCard({ href, title, subject, badge }: { href: string; title: string; subject?: { name: string; icon: string; color: string; gradeId: number }; badge: string }) {
  const col = color(subject?.color ?? "blue");
  return (
    <Link href={href} className="group rounded-3xl bg-white shadow-sm border border-slate-200 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition">
      <div className={`h-24 bg-gradient-to-br ${col.grad} flex items-center justify-center text-5xl`}>
        <span className="group-hover:scale-110 transition">{subject?.icon}</span>
      </div>
      <div className="p-4">
        <div className="text-xs font-bold text-slate-500">{subject?.gradeId}. Sınıf · {subject?.name}</div>
        <div className="font-extrabold mt-1 leading-snug">{title}</div>
        <div className={`inline-block mt-2 text-xs font-bold px-2 py-1 rounded-full ${col.soft} ${col.text}`}>{badge}</div>
      </div>
    </Link>
  );
}

function Stat({ n, label }: { n: number | string; label: string }) {
  return (
    <div className="rounded-2xl bg-blue-50 p-4">
      <div className="text-3xl font-black text-blue-700">{n}</div>
      <div className="text-sm font-bold text-slate-600">{label}</div>
    </div>
  );
}
