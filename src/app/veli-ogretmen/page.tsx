import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Veli ve Öğretmen Bilgilendirme" };

const ITEMS = [
  ["📚", "Müfredata uygunluk", "3. sınıf içerikleri Türkiye Yüzyılı Maarif Modeli öğrenme çıktılarına (MAT.3.x, FB.3.x, HB.3.x), 4. sınıf içerikleri 2026-2027'de 4. sınıfta uygulanan mevcut MEB programlarına göre hazırlanır. Her konuda ilgili kazanım kodu gösterilir; doğrulanmamış kodlar açıkça işaretlenir."],
  ["✍️", "Özgün içerik", "Konu anlatımları, etkinlikler ve sorular ekibimizce özgün olarak yazılır. Telifli kaynak kitapların sayfaları veya soruları kopyalanmaz; aynı kazanımları ölçen yeni sorular üretilir."],
  ["🧒", "Öğrenci hesabı", "Öğrenci hesaplarını veli veya öğretmen, yönetim panelinden açar. Çocuktan e-posta, telefon veya kimlik bilgisi istenmez; yalnızca takma ad/ad, sınıf ve şifre tutulur. Hesap açılırken veli onayı alınır."],
  ["📈", "Gelişim takibi", "Öğretmen ve yöneticiler, panelden öğrencilerin sınav sonuçlarını, ders ve konu bazında başarılarını ve eksik konularını görebilir."],
  ["🛡️", "Güvenlik", "Şifreler tek yönlü özetlenerek saklanır, oturumlar 12 saat sonra kapanır. Sınav cevapları sınav bitene kadar tarayıcıya gönderilmez. Reklam ve üçüncü taraf izleme kullanılmaz."],
  ["🛠️", "İçerik yönetimi", "Sınıf, ders, ünite, konu, video bağlantısı, sunum/PDF, soru ve sınavlar yönetim panelinden kod değiştirmeden eklenip güncellenebilir."],
];

export default function InfoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-4xl font-black">👨‍👩‍👧 Veli ve Öğretmen Bilgilendirme</h1>
      <p className="text-slate-600 mt-2">Başarılı Beyinler'in nasıl çalıştığını ve çocuğunuzun verilerini nasıl koruduğumuzu özetledik.</p>
      <div className="grid md:grid-cols-2 gap-5 mt-8">
        {ITEMS.map(([icon, title, text]) => (
          <section key={title} className="rounded-3xl bg-white border border-slate-200 p-6">
            <div className="text-4xl">{icon}</div>
            <h2 className="text-xl font-black mt-2">{title}</h2>
            <p className="text-slate-700 mt-1">{text}</p>
          </section>
        ))}
      </div>
      <section className="mt-8 rounded-3xl bg-blue-50 border-2 border-blue-200 p-6">
        <h2 className="text-xl font-black">Nasıl başlanır?</h2>
        <ol className="list-decimal pl-6 mt-2 space-y-1">
          <li>Öğretmen/yönetici hesabıyla <Link href="/giris" className="underline font-bold">giriş yapın</Link>.</li>
          <li>Yönetim panelinde <strong>Kullanıcılar</strong> bölümünden öğrenci hesabı oluşturun ve veli onayını işaretleyin.</li>
          <li>Kullanıcı adı ve şifreyi öğrenciyle paylaşın. Öğrenci giriş yaptığında ilerlemesi hesabına kaydedilir.</li>
        </ol>
        <p className="mt-3 text-sm">Ayrıntılar: <Link href="/gizlilik" className="underline font-bold">Gizlilik ve Çocuk Verileri</Link></p>
      </section>
    </div>
  );
}
