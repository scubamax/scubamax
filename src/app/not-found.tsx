import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <div className="text-7xl">🧭</div>
      <h1 className="text-3xl font-black mt-4">Aradığın sayfa bulunamadı</h1>
      <p className="text-slate-600 mt-2">Bu konu henüz hazırlanıyor olabilir ya da bağlantı değişmiş olabilir.</p>
      <div className="flex justify-center gap-3 mt-6">
        <Link href="/" className="px-5 py-3 rounded-2xl bg-blue-600 text-white font-extrabold">Ana sayfa</Link>
        <Link href="/sinavlar" className="px-5 py-3 rounded-2xl bg-slate-100 font-extrabold">Sınavlar</Link>
      </div>
    </div>
  );
}
