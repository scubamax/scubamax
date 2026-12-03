import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { currentUser } from "@/lib/auth";

const nunito = Nunito({ subsets: ["latin", "latin-ext"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Başarılı Beyinler – 3. ve 4. Sınıf Dijital Eğitim Platformu", template: "%s | Başarılı Beyinler" },
  description:
    "MEB öğretim programlarına uygun 3. ve 4. sınıf konu anlatımları, animasyonlu dersler, interaktif etkinlikler, konu tarama testleri ve deneme sınavları.",
  keywords: ["3. sınıf", "4. sınıf", "konu anlatımı", "deneme sınavı", "MEB", "Maarif Modeli", "ilkokul"],
  applicationName: "Başarılı Beyinler",
};

export const viewport: Viewport = { themeColor: "#2563eb", width: "device-width", initialScale: 1 };

const NAV = [
  { href: "/sinif/3", label: "3. Sınıf" },
  { href: "/sinif/4", label: "4. Sınıf" },
  { href: "/sinavlar", label: "Sınavlar" },
  { href: "/panel", label: "Panelim" },
  { href: "/veli-ogretmen", label: "Veli & Öğretmen" },
];

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  return (
    <html lang="tr" className={nunito.variable}>
      <body className="min-h-screen flex flex-col antialiased">
        <a href="#icerik" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-white p-2 rounded z-50">
          İçeriğe geç
        </a>
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
          <div className="mx-auto max-w-6xl px-4 h-16 flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 font-extrabold text-lg shrink-0" aria-label="Başarılı Beyinler ana sayfa">
              <span className="text-3xl" aria-hidden>🧠</span>
              <span>
                <span className="text-blue-600">Başarılı</span> <span className="text-orange-500">Beyinler</span>
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-1 ml-auto" aria-label="Ana menü">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="px-3 py-2 rounded-xl font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition">
                  {n.label}
                </Link>
              ))}
              {user ? (
                <UserMenu name={user.displayName} role={user.role} />
              ) : (
                <Link href="/giris" className="ml-2 px-4 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition">
                  Giriş Yap
                </Link>
              )}
            </nav>
            <details className="md:hidden ml-auto relative">
              <summary className="list-none cursor-pointer px-3 py-2 rounded-xl bg-blue-50 font-bold text-blue-700" aria-label="Menüyü aç">
                ☰ Menü
              </summary>
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 flex flex-col">
                {NAV.map((n) => (
                  <Link key={n.href} href={n.href} className="px-3 py-3 rounded-xl font-bold hover:bg-blue-50">
                    {n.label}
                  </Link>
                ))}
                {user ? (
                  <>
                    {user.role !== "student" && (
                      <Link href="/yonetim" className="px-3 py-3 rounded-xl font-bold hover:bg-blue-50">Yönetim Paneli</Link>
                    )}
                    <form action="/api/auth/logout" method="post">
                      <button className="w-full text-left px-3 py-3 rounded-xl font-bold hover:bg-blue-50">Çıkış ({user.displayName})</button>
                    </form>
                  </>
                ) : (
                  <Link href="/giris" className="px-3 py-3 rounded-xl font-bold bg-blue-600 text-white text-center">Giriş Yap</Link>
                )}
              </div>
            </details>
          </div>
        </header>
        <main id="icerik" className="flex-1">{children}</main>
        <footer className="bg-slate-900 text-slate-300 mt-16">
          <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-3 text-sm">
            <div>
              <div className="font-extrabold text-white text-lg mb-2">🧠 Başarılı Beyinler</div>
              <p>MEB öğretim programlarına uygun, 3. ve 4. sınıf öğrencileri için özgün içerikli dijital eğitim platformu.</p>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-bold text-white">Bağlantılar</span>
              <Link href="/sinif/3" className="hover:text-white">3. Sınıf Dersleri</Link>
              <Link href="/sinif/4" className="hover:text-white">4. Sınıf Dersleri</Link>
              <Link href="/sinavlar" className="hover:text-white">Deneme Sınavları</Link>
              <Link href="/gizlilik" className="hover:text-white">Gizlilik ve Çocuk Verileri</Link>
            </div>
            <div>
              <span className="font-bold text-white">Kaynaklar</span>
              <p className="mt-1">
                Konu haritası ve öğrenme çıktıları{" "}
                <a className="underline hover:text-white" href="https://tymm.meb.gov.tr" target="_blank" rel="noreferrer">
                  MEB Türkiye Yüzyılı Maarif Modeli
                </a>{" "}
                ve MEB öğretim programlarına dayanır. Anlatımlar ve sorular özgündür; telifli kitap içerikleri kopyalanmamıştır.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

function UserMenu({ name, role }: { name: string; role: string }) {
  return (
    <div className="flex items-center gap-2 ml-2">
      {role !== "student" && (
        <Link href="/yonetim" className="px-3 py-2 rounded-xl bg-violet-100 text-violet-800 font-bold">Yönetim</Link>
      )}
      <form action="/api/auth/logout" method="post">
        <button className="px-3 py-2 rounded-xl bg-slate-100 font-bold hover:bg-slate-200" title="Çıkış yap">
          👤 {name} · Çıkış
        </button>
      </form>
    </div>
  );
}
