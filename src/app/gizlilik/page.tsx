import type { Metadata } from "next";

export const metadata: Metadata = { title: "Gizlilik ve Çocuk Verileri" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 prose-kid">
      <h1 className="text-4xl font-black">🛡️ Gizlilik ve Çocuk Verileri</h1>
      <p className="text-sm text-slate-500">Bu metin platformun teknik olarak nasıl çalıştığını açıklar. Yayına almadan önce kurumunuzun 6698 sayılı KVKK kapsamındaki aydınlatma metni ve açık rıza süreçleriyle hukuki olarak gözden geçirilmelidir.</p>
      <h2 className="text-2xl font-black mt-6">Toplanan veriler</h2>
      <ul>
        <li><strong>Öğrenci hesabı:</strong> kullanıcı adı, görünen ad (takma ad olabilir), sınıf, şifre özeti, hesabı açan kişi ve veli onayı bilgisi.</li>
        <li><strong>Öğrenme verileri:</strong> açılan konu bölümleri, tamamlanan etkinlikler, sınav cevapları ve sonuçları.</li>
        <li><strong>Misafir kullanım:</strong> ilerleme yalnızca kullanıcının kendi tarayıcısında saklanır; sunucuya kişisel bilgi gönderilmez. Misafir sınav sonuçları isimsiz olarak istatistiklere eklenir.</li>
      </ul>
      <h2 className="text-2xl font-black mt-6">Toplanmayan veriler</h2>
      <ul>
        <li>Çocuktan e-posta, telefon, adres, T.C. kimlik numarası veya fotoğraf istenmez.</li>
        <li>Reklam, reklam çerezi ve üçüncü taraf izleme araçları kullanılmaz.</li>
        <li>Gömülü videolar YouTube'un çerez azaltılmış (youtube-nocookie) adresiyle yüklenir.</li>
      </ul>
      <h2 className="text-2xl font-black mt-6">Veli onayı ve haklar</h2>
      <p>Öğrenci hesabı yalnızca veli onayı işaretlenerek oluşturulabilir. Veli, öğrencinin verilerinin silinmesini öğretmen/yöneticiden talep edebilir; hesap silindiğinde ilerleme verisi de silinir.</p>
      <h2 className="text-2xl font-black mt-6">Güvenlik</h2>
      <ul>
        <li>Şifreler scrypt ile tek yönlü özetlenir.</li>
        <li>Oturum çerezleri imzalı, httpOnly ve 12 saat geçerlidir.</li>
        <li>Veritabanında satır düzeyi güvenlik açıktır; öğrenci verilerine istemciden doğrudan erişilemez.</li>
      </ul>
    </div>
  );
}
