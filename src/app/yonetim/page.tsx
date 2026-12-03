import Link from "next/link";
import { getStore } from "@/lib/store";
import { requireRole } from "@/lib/auth";
import { importSeed } from "./actions";
import { Panel, btn, btnGhost } from "@/components/admin-ui";

export default async function AdminHome() {
  const store = getStore();
  const [c, users, attempts, me] = await Promise.all([store.getCatalog(), store.listUsers(), store.listAttempts({ limit: 1000 }), requireRole("admin", "teacher")]);
  const pub = c.topics.filter((t) => t.status === "published").length;
  const stats = [
    ["Sınıf", c.grades.length], ["Ders", c.subjects.length], ["Ünite", c.units.length],
    ["Konu (yayında)", `${pub} / ${c.topics.length}`], ["Soru", c.questions.length], ["Sınav", c.exams.length],
    ["Öğrenci", users.filter((u) => u.role === "student").length], ["Sınav sonucu", attempts.length],
  ];
  const noOutcome = c.topics.filter((t) => t.status === "published" && !t.outcomes.length);
  const lowQ = c.topics.filter((t) => t.status === "published" && c.questions.filter((q) => q.topicId === t.id && q.pool === "tarama").length < 10);
  const unverifiedVideo = c.topics.filter((t) => t.video.url && !t.video.verifiedAt);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">📊 Yönetim Özeti</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map(([l, v]) => (
          <div key={l as string} className="rounded-2xl bg-white border border-slate-200 p-4">
            <div className="text-2xl font-black">{v}</div>
            <div className="text-sm font-bold text-slate-600">{l}</div>
          </div>
        ))}
      </div>
      <Panel title="İçerik kalite kontrolü">
        <ul className="space-y-1 text-sm">
          <li>{lowQ.length ? "⚠️" : "✅"} En az 10 tarama sorusu olmayan yayındaki konu: {lowQ.length ? lowQ.map((t) => t.title).join(", ") : "yok"}</li>
          <li>{noOutcome.length ? "⚠️" : "✅"} Kazanımı girilmemiş yayındaki konu: {noOutcome.length || "yok"}</li>
          <li>{unverifiedVideo.length ? "⚠️" : "✅"} Doğrulanmamış video bağlantısı: {unverifiedVideo.length || "yok"}</li>
          <li>ℹ️ İçeriği hazırlanmayı bekleyen (planlanan) konu: {c.topics.filter((t) => t.status === "planned").length}</li>
        </ul>
      </Panel>
      {me?.role === "admin" && (
        <Panel title="Başlangıç içeriği">
          <p className="text-sm text-slate-600">
            Kodla gelen konu haritası, konu içerikleri, sorular ve sınavlar veritabanına aktarılır. Var olan kayıtlarınıza dokunulmaz; yalnızca eksikler eklenir. Supabase'e ilk geçişte bu düğmeyi kullanın.
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            <form action={importSeed}><button className={btn}>Eksik başlangıç içeriğini aktar</button></form>
            <form action={importSeed}>
              <input type="hidden" name="overwrite" value="1" />
              <button className={btnGhost} title="Panelden yaptığınız değişikliklerin üzerine yazar">Tümünü başlangıç sürümüne döndür</button>
            </form>
          </div>
        </Panel>
      )}
      <Panel title="Hızlı işlemler">
        <div className="flex flex-wrap gap-2">
          <Link href="/yonetim/konular" className={btn}>+ Konu ekle</Link>
          <Link href="/yonetim/sorular" className={btn}>+ Soru ekle</Link>
          <Link href="/yonetim/sinavlar" className={btn}>+ Sınav hazırla</Link>
          <Link href="/yonetim/kullanicilar" className={btn}>+ Öğrenci hesabı</Link>
        </div>
      </Panel>
    </div>
  );
}
