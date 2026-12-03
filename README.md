# 🧠 Başarılı Beyinler – 3. ve 4. Sınıf Dijital Eğitim Platformu

MEB öğretim programlarına uygun; konu anlatımı, animasyonlu video ders, görsel sunum, interaktif etkinlik, konu tarama testi ve deneme sınavı içeren eğitim platformu.

- **Teknoloji:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript · Supabase/PostgreSQL
- **Proje planı ve müfredat konu haritası:** [docs/PROJE_PLANI.md](docs/PROJE_PLANI.md)
- **Veritabanı şeması:** [supabase/schema.sql](supabase/schema.sql)

## Neler var?

| Modül | Açıklama |
|---|---|
| Ana sayfa | Karşılama, 3./4. sınıf bölümleri, ders kategorileri, video dersler, en çok çalışılan ve yeni konular, deneme sınavları, etkinlikler, başarı alanı, veli/öğretmen bilgisi |
| Konu sayfası | 🎬 Video ders (doğrulanmış YouTube bağlantısı veya sesli animasyonlu anlatım + çekim senaryosu) · 🖼️ Görsel sunum, kavram haritası, bilgi kartları · 📖 Yazılı anlatım (giriş, hedefler, bölümler, çözümlü örnekler, günlük yaşam, özet, kendini dene) · 🎮 6 etkinlik (doğru-yanlış, eşleştirme, boşluk doldurma, kelime bulmaca, sürükle-bırak, bilgi yarışması) · 📝 Konu tarama ve konu sonu testleri |
| Sınav motoru | Süre sayacı, soru haritası, önceki/sonraki, boş soru takibi, otomatik bitirme, sunucu tarafı puanlama (cevaplar sınav bitmeden tarayıcıya gönderilmez), D/Y/B, başarı yüzdesi, ders ve konu bazında rapor, eksik konular, cevap anahtarı ve çözümler, kaldığı yerden devam |
| Öğrenci paneli | Sınıf, tamamlanan konular, izlenen videolar, çözülen testler, sonuçlar, başarı grafiği, eksik konular, rozetler, günlük hedef, ilerleme yüzdesi, kaldığı yerden devam |
| Yönetim paneli | Sınıf/ders/ünite/konu ekleme, video bağlantısı, sunum/PDF/görsel yükleme, soru bankası, sınav hazırlama (kurallı veya elle), kullanıcılar (veli onaylı öğrenci hesabı), sonuçlar ve öğrenci gelişimi, içerik kalite kontrolü |

### İçerik durumu (dürüst özet)

- Konu haritası: 3. sınıf (Maarif Modeli kodlarıyla) ve 4. sınıf tüm dersleri listelenir.
- **Tam içerikli konular (5):** 3. sınıf Matematik "1000'e Kadar Sayılar", "Tek ve Çift Sayılar"; 3. sınıf Fen "Maddenin Hâlleri"; 3. sınıf Hayat Bilgisi "Trafik Kuralları ve Güvenliğim"; 4. sınıf Matematik "Altı Basamaklı Doğal Sayılar". Her birinde 12 tarama + 12 değerlendirme = 24 özgün soru.
- Diğer konular "Hazırlanıyor" olarak görünür ve boş sayfa açmaz. İçerikler dalgalar hâlinde eklenecektir.
- Dış video bağlantısı eklenmedi; doğrulanmadan bağlantı konmaz. Yerine özgün, sesli animasyonlu anlatım var.

## Yerelde çalıştırma

```bash
npm install
npm run dev
# http://localhost:3000
```

Supabase tanımlı değilse veriler `data/db.json` dosyasında tutulur ve başlangıç içeriği otomatik yüklenir.

### Örnek yönetici hesabı oluşturma

1. Uygulamayı açın ve **/kurulum** adresine gidin (yönetici yoksa /yonetim de buraya yönlendirir).
2. Ad, kullanıcı adı ve en az 8 karakterli şifre girin. Üretimde ayrıca `SETUP_TOKEN` değerini girmeniz istenir.
3. Hesap oluşunca yönetim paneline girersiniz. Kurulum sayfası, ilk yönetici oluşturulduktan sonra kapanır.
4. Öğretmen ve öğrenci hesaplarını **Yönetim → Kullanıcılar** bölümünden açın (öğrenci için veli onayı kutusu zorunlu).

## Bulutta yayına alma (Supabase + Vercel)

1. **Supabase**: [supabase.com](https://supabase.com) üzerinde proje açın. *SQL Editor*'e `supabase/schema.sql` dosyasının tamamını yapıştırıp çalıştırın (tablolar, RLS kuralları ve `materials` dosya alanı oluşur).
2. *Project Settings → API* sayfasından **Project URL** ve **service_role** anahtarını alın. (service_role anahtarı yalnızca sunucuda kullanılır; tarayıcıya gönderilmez.)
3. **Vercel**: Depoyu Vercel'e içe aktarın. *Environment Variables* bölümüne `.env.example` içindeki değişkenleri girin: `AUTH_SECRET`, `SETUP_TOKEN`, `SITE_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`.
4. Deploy edin, ardından `https://siteniz/kurulum` adresinden yöneticiyi oluşturun.
5. **Yönetim → Özet → "Eksik başlangıç içeriğini aktar"** düğmesiyle konu haritasını, içerikleri, soruları ve sınavları Supabase'e aktarın. Bundan sonra tüm içerik panelden yönetilir.

> Vercel'de dosya sistemi kalıcı değildir; bu yüzden üretimde mutlaka Supabase kullanılmalıdır.

### Veri kaybına karşı

- Supabase: *Database → Backups* bölümünden günlük yedeklemeyi açık tutun (ücretli planlarda zaman noktasına dönüş mevcuttur).
- Alt kaydı olan sınıf/ders/ünite/konu silinemez; soru ve konu silme işlemleri yalnızca yöneticidedir.
- Yerel modda `data/db.json` atomik yazılır (geçici dosya + yeniden adlandırma).

## Yeni içerik ekleme

- **Panelden:** Yönetim → Konular → konu seç → kazanımlar, video, sahneler, içerik JSON'u, sorular. İçeriksiz konu yayımlanamaz; her soruda çözüm zorunludur.
- **Kodla (toplu):** `src/content/topics/` altına mevcut dosyalar gibi bir konu dosyası ekleyip `src/content/seed.ts` içindeki listeye ekleyin, ardından paneldeki aktarma düğmesini kullanın.

## Güvenlik ve çocuk verileri

- Şifreler scrypt ile özetlenir; oturum çerezi HMAC imzalı, httpOnly, 12 saat.
- Öğrencilerden e-posta/telefon istenmez; veli onayı kaydedilir. Reklam ve üçüncü taraf izleme yoktur.
- Sınav cevapları imzalı jetonla sunucuda puanlanır; soru bankası herkese açık API'ye kapalıdır (RLS).
- `/gizlilik` sayfası yayından önce kurumunuzun KVKK aydınlatma metniyle hukuken gözden geçirilmelidir.

## Komutlar

```bash
npm run dev     # geliştirme sunucusu
npm run build   # üretim derlemesi
npm run start   # üretim sunucusu
npm run lint    # ESLint
```
