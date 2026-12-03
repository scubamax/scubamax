import { questions, type FullTopic } from "../helpers";

const ID = "3-mat-1000e-kadar-sayilar";

export const topic: FullTopic = {
  id: ID,
  summary: "Üç basamaklı sayıları okuma, yazma, basamak değerlerine ayırma (çözümleme) ve sıralama.",
  video: {
    scenes: [
      {
        title: "Merhaba sayı kâşifleri!",
        emoji: "👋",
        visual: "Bugün 1000'e kadar sayıların dünyasına yolculuk yapıyoruz.",
        narration:
          "Merhaba sevgili sayı kâşifleri! Bugün sizinle 1000'e kadar olan sayıları tanıyacağız. Bu sayıları okumayı, yazmayı ve basamaklarına ayırmayı öğreneceğiz.",
      },
      {
        title: "Birlik, onluk, yüzlük",
        emoji: "🧱",
        visual: "1 küp = 1 birlik · 10 birlik = 1 onluk çubuk · 10 onluk = 1 yüzlük tabaka",
        narration:
          "Elimizde küçük küpler olduğunu düşünelim. Bir küp, bir birliktir. On küpü yan yana dizersek bir onluk çubuk elde ederiz. On onluk çubuğu birleştirirsek bir yüzlük tabaka olur.",
      },
      {
        title: "Bin nasıl oluşur?",
        emoji: "🎁",
        visual: "10 yüzlük = 1000 (bin)",
        narration:
          "Peki on tane yüzlük tabakayı üst üste koyarsak ne olur? Kocaman bir küp elde ederiz. Bu küp tam bin tane birlikten oluşur. Yani on yüzlük, bin eder.",
      },
      {
        title: "Basamak tablosu",
        emoji: "📊",
        visual: "Yüzler | Onlar | Birler → 3 | 4 | 7 = 347",
        narration:
          "Üç yüz kırk yedi sayısını basamak tablosuna yerleştirelim. Yüzler basamağında 3, onlar basamağında 4, birler basamağında 7 var. 3'ün basamak değeri 300, 4'ün basamak değeri 40, 7'nin basamak değeri 7'dir.",
      },
      {
        title: "Sayıyı çözümleyelim",
        emoji: "🧩",
        visual: "347 = 300 + 40 + 7",
        narration:
          "Bir sayıyı basamak değerlerinin toplamı şeklinde yazmaya çözümleme denir. Üç yüz kırk yedi, üç yüz artı kırk artı yedi şeklinde çözümlenir.",
      },
      {
        title: "Hangisi daha büyük?",
        emoji: "⚖️",
        visual: "526 ? 562 → Yüzler eşit (5=5), onlara bak: 2 < 6 → 526 < 562",
        narration:
          "İki sayıyı karşılaştırırken önce yüzler basamağına bakarız. Eşitse onlar basamağına, o da eşitse birler basamağına geçeriz. Beş yüz yirmi altı ile beş yüz altmış ikiyi karşılaştıralım. Yüzler eşit, onlarda 2, 6'dan küçük. O hâlde beş yüz yirmi altı daha küçüktür.",
      },
      {
        title: "Haydi tekrar edelim!",
        emoji: "⭐",
        visual: "Oku → Yaz → Çözümle → Karşılaştır",
        narration:
          "Bugün sayıları okumayı, yazmayı, çözümlemeyi ve karşılaştırmayı öğrendik. Şimdi etkinliklerle bilgilerimizi pekiştirme zamanı. Başarılar!",
      },
    ],
  },
  content: {
    lesson: {
      intro:
        "Çevremizde pek çok sayı görürüz: kitabımızın sayfa sayısı, okulumuzdaki öğrenci sayısı, bir otobüsün hat numarası... Bu sayıların çoğu üç basamaklıdır. Bu konuda 1000'e kadar olan sayıları tanıyacak, okuyup yazmayı, basamaklarına ayırmayı ve sıralamayı öğreneceğiz.",
      goals: [
        "1000'e kadar olan sayıları okuyup yazabileceğim.",
        "Bir sayıdaki rakamların basamak adını ve basamak değerini söyleyebileceğim.",
        "Sayıları yüzlük, onluk ve birliklerine ayırarak çözümleyebileceğim.",
        "Sayıları karşılaştırıp küçükten büyüğe veya büyükten küçüğe sıralayabileceğim.",
      ],
      sections: [
        {
          heading: "Birlik, onluk, yüzlük ve bin",
          body:
            "**10 birlik = 1 onluk**\n**10 onluk = 1 yüzlük**\n**10 yüzlük = 1000 (bin)**\n\nOnluk taban blokları ile düşünürsek: küçük küp birliği, çubuk onluğu, kare tabaka yüzlüğü gösterir.",
          important: "1000 sayısı dört basamaklı en küçük sayıdır ve 10 tane yüzlükten oluşur.",
        },
        {
          heading: "Basamak adı ve basamak değeri",
          body:
            "Üç basamaklı bir sayıda sağdan sola doğru **birler**, **onlar** ve **yüzler** basamakları bulunur.\n\nÖrneğin **582** sayısında:\n- 5 rakamı yüzler basamağındadır, basamak değeri **500**'dür.\n- 8 rakamı onlar basamağındadır, basamak değeri **80**'dir.\n- 2 rakamı birler basamağındadır, basamak değeri **2**'dir.",
          important: "Bir rakamın basamak değeri, bulunduğu basamağa göre değişir. 5 rakamı 50'de 50, 500'de 500 değerindedir.",
        },
        {
          heading: "Sayıları okuma ve yazma",
          body:
            "Sayıları okurken önce yüzler, sonra onlar, en son birler basamağı okunur.\n- 475 → dört yüz yetmiş beş\n- 806 → sekiz yüz altı (onlar basamağındaki 0 okunmaz)\n- 930 → dokuz yüz otuz",
          important: "Sıfır (0) olan basamak okunmaz ama yazarken mutlaka yazılır: \"yedi yüz dört\" = 704.",
        },
        {
          heading: "Çözümleme",
          body:
            "Bir sayıyı basamak değerlerinin toplamı biçiminde yazmaya **çözümleme** denir.\n- 347 = 300 + 40 + 7\n- 347 = 3 yüzlük + 4 onluk + 7 birlik\n- 905 = 900 + 5",
        },
        {
          heading: "Karşılaştırma ve sıralama",
          body:
            "İki sayıyı karşılaştırırken **önce yüzler** basamağına bakarız. Yüzler eşitse **onlar**, onlar da eşitse **birler** basamağını karşılaştırırız.\n- 615 > 598 (6 yüzlük, 5 yüzlükten fazladır)\n- 526 < 562 (yüzler eşit, onlarda 2 < 6)\n\n**>** büyüktür, **<** küçüktür, **=** eşittir işaretidir. İşaretin açık ağzı her zaman büyük sayıya bakar.",
        },
      ],
      examples: [
        {
          question: "4 yüzlük, 0 onluk ve 9 birlikten oluşan sayıyı yazıp okuyunuz.",
          steps: ["Yüzler basamağına 4 yazılır.", "Onlar basamağına 0 yazılır.", "Birler basamağına 9 yazılır."],
          answer: "409 – dört yüz dokuz",
        },
        {
          question: "736 sayısını çözümleyiniz.",
          steps: ["7 yüzler basamağında: 700", "3 onlar basamağında: 30", "6 birler basamağında: 6"],
          answer: "736 = 700 + 30 + 6",
        },
        {
          question: "431, 413, 341 sayılarını büyükten küçüğe sıralayınız.",
          steps: [
            "Yüzler basamağına bakılır: 4, 4, 3 → 341 en küçüktür.",
            "431 ve 413'te yüzler eşit; onlara bakılır: 3 > 1",
            "O hâlde 431 > 413",
          ],
          answer: "431 > 413 > 341",
        },
      ],
      dailyLife: [
        "Bir apartmanın kapı numarası 128 ise bu sayı 1 yüzlük, 2 onluk ve 8 birlikten oluşur.",
        "Okul kütüphanesinde 650 kitap varsa bu sayı 65 tane onluğa eşittir.",
        "Market fişindeki fiyatları karşılaştırırken de sayıları sıralarız.",
      ],
      summary: [
        "10 birlik = 1 onluk, 10 onluk = 1 yüzlük, 10 yüzlük = 1000.",
        "Üç basamaklı sayılarda birler, onlar ve yüzler basamağı vardır.",
        "Basamak değeri, rakamın bulunduğu basamağa göre belirlenir.",
        "Çözümleme: 582 = 500 + 80 + 2.",
        "Karşılaştırmaya her zaman en büyük basamaktan (yüzler) başlanır.",
      ],
      selfCheck: [
        "6 yüzlük ve 5 birlikten oluşan sayı kaçtır?",
        "870 sayısında 7 rakamının basamak değeri kaçtır?",
        "299 mu büyüktür, 301 mi?",
      ],
      selfCheckAnswers: ["605", "70", "301 > 299"],
    },
    slides: [
      {
        title: "1000'e Kadar Sayılar",
        emoji: "🔢",
        kind: "info",
        bullets: ["Sayıları okuyacağız", "Basamaklara ayıracağız", "Karşılaştırıp sıralayacağız"],
      },
      {
        title: "Onluk Taban Blokları",
        emoji: "🧱",
        kind: "info",
        bullets: ["▪ 1 küp = 1 birlik", "▬ 1 çubuk = 10 birlik = 1 onluk", "■ 1 tabaka = 10 onluk = 1 yüzlük", "🎁 10 yüzlük = 1000"],
      },
      {
        title: "Basamak Tablosu",
        emoji: "📊",
        kind: "example",
        bullets: ["Sayı: 582", "Yüzler: 5 → 500", "Onlar: 8 → 80", "Birler: 2 → 2"],
      },
      {
        title: "Sıfırın Gücü",
        emoji: "0️⃣",
        kind: "tip",
        bullets: ["704 → yedi yüz dört", "740 → yedi yüz kırk", "Sıfır okunmaz ama mutlaka yazılır!"],
      },
      {
        title: "Kim Daha Büyük?",
        emoji: "⚖️",
        kind: "example",
        bullets: ["1. Yüzlere bak", "2. Eşitse onlara bak", "3. O da eşitse birlere bak", "526 < 562"],
      },
      {
        title: "Biliyor muydunuz?",
        emoji: "💡",
        kind: "fun",
        bullets: ["999, üç basamaklı en büyük sayıdır.", "Ona 1 eklersek dört basamaklı en küçük sayı 1000 olur."],
      },
    ],
    conceptMap: {
      center: "1000'e Kadar Sayılar",
      branches: [
        { label: "Basamaklar", items: ["Birler", "Onlar", "Yüzler"] },
        { label: "Okuma-Yazma", items: ["475 → dört yüz yetmiş beş", "0 okunmaz, yazılır"] },
        { label: "Çözümleme", items: ["582 = 500 + 80 + 2", "5 yüzlük 8 onluk 2 birlik"] },
        { label: "Sıralama", items: ["Önce yüzler", "> büyüktür", "< küçüktür"] },
      ],
    },
    infoCards: [
      { emoji: "🧱", front: "10 onluk kaç eder?", back: "1 yüzlük (100)" },
      { emoji: "🎁", front: "10 yüzlük kaç eder?", back: "1000 (bin)" },
      { emoji: "🔍", front: "Basamak değeri nedir?", back: "Rakamın bulunduğu basamağa göre aldığı değer. 382'de 8'in basamak değeri 80'dir." },
      { emoji: "🧩", front: "Çözümleme nedir?", back: "Sayıyı basamak değerlerinin toplamı olarak yazmaktır: 645 = 600 + 40 + 5" },
    ],
    activities: {
      trueFalse: [
        { statement: "10 yüzlük 1000 eder.", answer: true, explain: "10 × 100 = 1000" },
        { statement: "508 sayısı 'beş yüz seksen' diye okunur.", answer: false, explain: "508 'beş yüz sekiz' diye okunur. 'Beş yüz seksen' 580'dir." },
        { statement: "273 sayısında 7 rakamının basamak değeri 70'tir.", answer: true, explain: "7 onlar basamağındadır, değeri 70'tir." },
        { statement: "999, üç basamaklı en küçük sayıdır.", answer: false, explain: "Üç basamaklı en küçük sayı 100, en büyük sayı 999'dur." },
        { statement: "641 > 614", answer: true, explain: "Yüzler eşit, onlarda 4 > 1" },
      ],
      matching: [
        { left: "3 yüzlük", right: "300" },
        { left: "7 onluk", right: "70" },
        { left: "Dört yüz on", right: "410" },
        { left: "10 yüzlük", right: "1000" },
        { left: "900 + 8", right: "908" },
      ],
      fillBlanks: [
        { text: "582 sayısında 8 rakamının basamak değeri ___ 'dir.", answer: "80", options: ["8", "80", "800"] },
        { text: "6 yüzlük + 4 onluk + 1 birlik = ___", answer: "641", options: ["146", "614", "641"] },
        { text: "Üç basamaklı en büyük sayı ___ 'dur.", answer: "999", options: ["100", "999", "1000"] },
        { text: "350 ___ 305", answer: ">", options: [">", "<", "="] },
      ],
      wordSearch: { words: ["BASAMAK", "YÜZLÜK", "ONLUK", "BİRLİK", "SAYI", "BİN"], hint: "Bu konuda öğrendiğimiz kelimeleri bul!" },
      dragDrop: {
        categories: ["300'den küçük", "300 ile 600 arasında", "600'den büyük"],
        items: [
          { label: "125", category: "300'den küçük" },
          { label: "299", category: "300'den küçük" },
          { label: "305", category: "300 ile 600 arasında" },
          { label: "512", category: "300 ile 600 arasında" },
          { label: "601", category: "600'den büyük" },
          { label: "980", category: "600'den büyük" },
        ],
      },
      quiz: [
        { q: "Bir yüzlükte kaç tane birlik vardır?", options: ["10", "100", "1000"], answer: 1 },
        { q: "Hangisi 'iki yüz iki' sayısıdır?", options: ["220", "202", "22"], answer: 1 },
        { q: "Hangisi en büyüktür?", options: ["789", "798", "879"], answer: 2 },
        { q: "450 sayısında kaç tane onluk vardır?", options: ["5", "45", "450"], answer: 1 },
      ],
    },
  },
  sources: [
    { title: "MEB TYMM – İlkokul Matematik 3. Sınıf, Tema 1", url: "https://tymm.meb.gov.tr/ilkokul-matematik-dersi/unite/249" },
    { title: "Anlatım ve sorular Başarılı Beyinler ekibince özgün olarak hazırlanmıştır." },
  ],
  questions: questions(ID, 3, "3-matematik", [
    // ---- Konu tarama ----
    { pool: "tarama", d: "kolay", o: "MAT.3.1.1", q: "\"Dört yüz yetmiş beş\" sayısının rakamla yazılışı hangisidir?", a: ["457", "475", "4075", "745"], c: 1, e: "Dört yüz → 4 yüzlük, yetmiş → 7 onluk, beş → 5 birlik: 475." },
    { pool: "tarama", d: "kolay", o: "MAT.3.1.2", q: "638 sayısında 3 rakamının basamak değeri kaçtır?", a: ["3", "30", "300", "38"], c: 1, e: "3 rakamı onlar basamağındadır. Basamak değeri 3 onluk = 30'dur." },
    { pool: "tarama", d: "kolay", o: "MAT.3.1.1", q: "5 yüzlük, 2 onluk ve 7 birlikten oluşan sayı hangisidir?", a: ["572", "527", "257", "725"], c: 1, e: "500 + 20 + 7 = 527." },
    { pool: "tarama", d: "orta", o: "MAT.3.1.2", q: "904 sayısının çözümlenmiş hâli hangisidir?", a: ["900 + 40", "900 + 4", "90 + 4", "9 + 0 + 4"], c: 1, e: "9 yüzlük = 900, 0 onluk = 0, 4 birlik = 4. Yani 904 = 900 + 4." },
    { pool: "tarama", d: "orta", o: "MAT.3.1.3", q: "Aşağıdaki sayılardan hangisi en büyüktür?", a: ["389", "398", "383", "393"], c: 1, e: "Hepsinin yüzler basamağı 3'tür. Onlar basamağında en büyük rakam 9'dur: 398 ve 393. Birlerde 8 > 3 olduğundan en büyük sayı 398'dir." },
    { pool: "tarama", d: "orta", o: "MAT.3.1.3", q: "512, 215, 521 ve 125 sayılarının küçükten büyüğe sıralanışı hangisidir?", a: ["125 < 215 < 512 < 521", "215 < 125 < 512 < 521", "125 < 215 < 521 < 512", "512 < 521 < 215 < 125"], c: 0, e: "Yüzlere bakarız: 1 < 2 < 5. 512 ve 521'de onlara bakarız: 1 < 2. Sıralama: 125 < 215 < 512 < 521." },
    { pool: "tarama", d: "orta", o: "MAT.3.1.2", q: "700 + 6 + 30 toplamı hangi sayıya eşittir?", a: ["763", "736", "7036", "376"], c: 1, e: "700 yüzleri, 30 onları, 6 birleri gösterir: 700 + 30 + 6 = 736. Toplananların sırası sonucu değiştirmez." },
    { pool: "tarama", d: "zor", o: "MAT.3.1.1", q: "4, 0 ve 7 rakamlarını birer kez kullanarak yazılabilecek üç basamaklı en büyük sayı hangisidir?", a: ["704", "470", "740", "407"], c: 2, e: "En büyük rakam (7) yüzler basamağına, sonra 4 onlar basamağına, 0 birler basamağına yazılır: 740." },
    { pool: "tarama", d: "zor", o: "MAT.3.1.1", q: "Rakamları birbirinden farklı üç basamaklı en küçük sayı hangisidir?", a: ["100", "101", "102", "123"], c: 2, e: "Yüzler basamağı 0 olamaz, en küçük 1 olur. Onlara 0, birlere kalan en küçük rakam olan 2 yazılır: 102. (100 ve 101'de rakamlar tekrar ediyor.)" },
    { pool: "tarama", d: "zor", o: "MAT.3.1.3", q: "4☐6 sayısı 436'dan büyük ve 456'dan küçüktür. ☐ yerine hangi rakam gelmelidir?", a: ["3", "4", "5", "6"], c: 1, e: "Yüzler ve birler eşit. Onlar basamağı 3'ten büyük, 5'ten küçük olmalı: 4. Sayı 446'dır." },
    { pool: "tarama", d: "yeni-nesil", o: "MAT.3.1.1", q: "Bir kırtasiyede kalemler 100'lük kutularda, 10'luk paketlerde ve tek tek satılıyor. Elif 3 kutu, 5 paket ve 8 tane tek kalem aldı. Elif toplam kaç kalem almıştır?", a: ["3058", "385", "358", "853"], c: 2, e: "3 kutu = 300, 5 paket = 50, 8 tek = 8 kalem. 300 + 50 + 8 = 358." },
    { pool: "tarama", d: "yeni-nesil", o: "MAT.3.1.3", q: "Kitap okuma yarışmasında Ali 245, Ayşe 254, Can 225 sayfa okudu. En çok okuyandan en az okuyana doğru sıralama hangisidir?", a: ["Ali, Ayşe, Can", "Ayşe, Ali, Can", "Can, Ali, Ayşe", "Ayşe, Can, Ali"], c: 1, e: "Yüzler eşit (2). Onlar: Ayşe 5, Ali 4, Can 2. Sıralama: Ayşe (254) > Ali (245) > Can (225)." },
    // ---- Konu sonu değerlendirme ----
    { pool: "degerlendirme", d: "kolay", o: "MAT.3.1.1", q: "806 sayısı nasıl okunur?", a: ["Seksen altı", "Sekiz yüz altmış", "Sekiz yüz altı", "Sekiz yüz sıfır altı"], c: 2, e: "Onlar basamağındaki 0 okunmaz: sekiz yüz altı." },
    { pool: "degerlendirme", d: "kolay", o: "MAT.3.1.2", q: "Yüzler basamağında 6, onlar basamağında 0, birler basamağında 9 olan sayı hangisidir?", a: ["690", "609", "069", "906"], c: 1, e: "Basamaklar soldan sağa yüzler-onlar-birler: 6-0-9 → 609." },
    { pool: "degerlendirme", d: "kolay", o: "MAT.3.1.1", q: "1000 sayısı kaç tane yüzlükten oluşur?", a: ["100", "10", "1", "1000"], c: 1, e: "10 yüzlük = 1000." },
    { pool: "degerlendirme", d: "orta", o: "MAT.3.1.2", q: "Hangi sayının onlar basamağındaki rakamın basamak değeri 50'dir?", a: ["205", "152", "512", "521"], c: 1, e: "152 sayısında onlar basamağında 5 vardır; basamak değeri 50'dir." },
    { pool: "degerlendirme", d: "orta", o: "MAT.3.1.3", q: "300 ile 400 arasındaki sayılardan hangisi 400'e, 300'den daha yakındır?", a: ["320", "340", "350", "380"], c: 3, e: "350, 300 ile 400'ün tam ortasıdır. 380, 350'den büyük olduğu için 400'e daha yakındır (400'e 20, 300'e 80 uzaklıkta)." },
    { pool: "degerlendirme", d: "orta", o: "MAT.3.1.3", q: "Aşağıdakilerden hangisi doğrudur?", a: ["609 > 690", "788 < 787", "450 > 405", "999 < 909"], c: 2, e: "450 ile 405'te yüzler eşit; onlarda 5 > 0 olduğu için 450 > 405 doğrudur." },
    { pool: "degerlendirme", d: "orta", o: "MAT.3.1.2", q: "457 sayısındaki rakamların basamak değerleri toplamı kaçtır?", a: ["16", "457", "754", "400"], c: 1, e: "400 + 50 + 7 = 457. Bir sayının basamak değerleri toplamı sayının kendisine eşittir." },
    { pool: "degerlendirme", d: "orta", o: "MAT.3.1.1", q: "3 yüzlük ve 14 onluktan oluşan sayı kaçtır?", a: ["314", "344", "440", "3140"], c: 2, e: "3 yüzlük = 300. 14 onluk = 140 (10 onluk bir yüzlük eder). 300 + 140 = 440." },
    { pool: "degerlendirme", d: "zor", o: "MAT.3.1.3", q: "6, 3 ve 8 rakamlarını birer kez kullanarak üç basamaklı sayılar yazılıyor. Bu sayılardan kaç tanesi 600'den büyüktür?", a: ["2", "3", "4", "6"], c: 2, e: "Yüzler basamağı 6 veya 8 olmalı: 638, 683, 836, 863. Toplam 4 sayı." },
    { pool: "degerlendirme", d: "zor", o: "MAT.3.1.2", q: "Bir sayının yüzler basamağında 7, onlar basamağında 4 vardır. Birler basamağındaki rakam, onlar basamağındaki rakamın 2 katıdır. Bu sayı kaçtır?", a: ["784", "748", "742", "487"], c: 1, e: "4'ün 2 katı 8'dir. Sayı: 7 yüzlük, 4 onluk, 8 birlik = 748." },
    { pool: "degerlendirme", d: "yeni-nesil", o: "MAT.3.1.3", q: "Bir müzeye gelen ziyaretçi sayıları şöyledir: Pazartesi 418, Salı 481, Çarşamba 408, Perşembe 480. En az ziyaretçi hangi gün gelmiştir?", a: ["Pazartesi", "Salı", "Çarşamba", "Perşembe"], c: 2, e: "Yüzler eşit (4). Onlar basamağı en küçük olanlar 418 ve 408 (1 ve 0). 0 < 1 olduğundan en küçük sayı 408, yani Çarşamba." },
    { pool: "degerlendirme", d: "yeni-nesil", o: "MAT.3.1.2", q: "Bir dolabın şifresi üç basamaklı bir sayıdır. İpuçları: Yüzler basamağı 5'ten büyük, 7'den küçüktür. Onlar basamağı 0'dır. Birler basamağı 3'tür. Şifre hangisidir?", a: ["503", "630", "603", "703"], c: 2, e: "5'ten büyük 7'den küçük rakam 6'dır. Sayı 6-0-3 → 603." },
  ]),
};
