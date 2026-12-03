import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Giriş Yap", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ hata?: string; next?: string }> }) {
  const { hata, next } = await searchParams;
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-3xl bg-white border-2 border-slate-200 p-8">
        <div className="text-5xl text-center">🔐</div>
        <h1 className="text-3xl font-black text-center mt-2">Giriş Yap</h1>
        <p className="text-center text-slate-600 mt-1 text-sm">Öğrenci, öğretmen ve yönetici girişi</p>
        {hata && <p role="alert" className="mt-4 rounded-xl bg-rose-50 border border-rose-200 p-3 font-bold text-rose-700">{hata}</p>}
        <form action="/api/auth/login" method="post" className="mt-6 space-y-4">
          <input type="hidden" name="next" value={next ?? ""} />
          <label className="block">
            <span className="font-bold">Kullanıcı adı</span>
            <input name="username" required autoComplete="username" className="mt-1 w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-blue-500 outline-none" />
          </label>
          <label className="block">
            <span className="font-bold">Şifre</span>
            <input name="password" type="password" required autoComplete="current-password" className="mt-1 w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-lg focus:border-blue-500 outline-none" />
          </label>
          <button className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-lg hover:bg-blue-700">Giriş</button>
        </form>
        <p className="text-sm text-slate-600 mt-6">
          Öğrenci hesapları veli veya öğretmen tarafından açılır; çocuklardan e-posta adresi istenmez. Hesabın yoksa{" "}
          <Link href="/panel" className="font-bold text-blue-700 underline">misafir olarak</Link> çalışabilirsin.
        </p>
      </div>
    </div>
  );
}
