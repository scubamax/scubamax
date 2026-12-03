import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { currentUser } from "@/lib/auth";
import { getStore } from "@/lib/store";
import { Flash } from "@/components/Flash";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Yönetim Paneli", robots: { index: false } };

const LINKS = [
  ["/yonetim", "📊 Özet"],
  ["/yonetim/yapi", "🏫 Sınıf · Ders · Ünite"],
  ["/yonetim/konular", "📚 Konular"],
  ["/yonetim/sorular", "❓ Soru Bankası"],
  ["/yonetim/sinavlar", "📝 Sınavlar"],
  ["/yonetim/kullanicilar", "👥 Kullanıcılar"],
  ["/yonetim/sonuclar", "📈 Sonuçlar ve Gelişim"],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  if (!user || user.role === "student") {
    const users = await getStore().listUsers();
    if (!users.some((u) => u.role === "admin")) redirect("/kurulum");
    redirect("/giris?next=/yonetim");
  }
  const mode = getStore().mode;
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 grid lg:grid-cols-[230px_1fr] gap-6">
      <aside className="lg:sticky lg:top-20 h-fit rounded-3xl bg-slate-900 text-white p-4">
        <div className="font-black text-lg">🛠️ Yönetim</div>
        <div className="text-xs text-slate-400 mt-1">{user.displayName} · {user.role === "admin" ? "Yönetici" : "Öğretmen"}</div>
        <nav className="mt-4 flex lg:flex-col gap-1 overflow-x-auto">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className="shrink-0 px-3 py-2 rounded-xl font-bold hover:bg-white/10">{label}</Link>
          ))}
        </nav>
        <div className={`mt-4 text-xs rounded-xl p-2 ${mode === "supabase" ? "bg-green-500/20 text-green-200" : "bg-yellow-500/20 text-yellow-100"}`}>
          Veri deposu: {mode === "supabase" ? "Supabase (PostgreSQL)" : "Yerel dosya (data/db.json)"}
        </div>
      </aside>
      <div className="min-w-0">
        <Suspense>
          <Flash />
        </Suspense>
        {children}
      </div>
    </div>
  );
}
