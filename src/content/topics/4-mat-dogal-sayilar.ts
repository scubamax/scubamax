import { questions, type FullTopic } from "../helpers";

const ID = "4-mat-dogal-sayilar";

export const topic: FullTopic = {
  id: ID,
  summary: "4, 5 ve 6 basamaklı doğal sayıları okuma-yazma, bölük ve basamaklar, yuvarlama ve sıralama.",
  video: {
    scenes: [
      { title: "Büyük sayılar dünyası", emoji: "🏟️", visual: "Bir stadyumda 52 718 seyirci!", narration: "Merhaba arkadaşlar! Bir futbol maçını elli iki bin yedi yüz on sekiz kişi izlemiş. Bu kadar büyük sayıları nasıl okuyup yazacağız? Bugün altı basamaklı doğal sayıları öğreniyoruz." },
      { title: "Bölükler", emoji: "🧺", visual: "Binler bölüğü | Birler bölüğü → 352 | 718", narration: "Büyük sayıları okumayı kolaylaştırmak için sağdan başlayarak rakamları üçerli gruplara ayırırız. Her gruba bölük denir. Sağdaki ilk bölük birler bölüğü, ikincisi binler bölüğüdür." },
      { title: "Basamaklar", emoji: "📊", visual: "Yüz binler · On binler · Binler | Yüzler · Onlar · Birler", narration: "Birler bölüğünde birler, onlar ve yüzler basamağı vardır. Binler bölüğünde ise binler, on binler ve yüz binler basamağı bulunur. Altı basamaklı bir sayının en büyük basamağı yüz binler basamağıdır." },
      { title: "Nasıl okunur?", emoji: "🗣️", visual: "305 040 → üç yüz beş BİN kırk", narration: "Okurken önce binler bölüğündeki sayıyı okuyup 'bin' deriz, sonra birler bölüğünü okuruz. Üç yüz beş bin kırk. Sıfır olan basamakları okumayız ama yazarken unutmayız." },
      { title: "Yuvarlama", emoji: "🎯", visual: "3 846 → en yakın yüzlük: 3 800", narration: "Bir sayıyı en yakın yüzlüğe yuvarlarken onlar basamağına bakarız. Onlar basamağı 5 veya daha büyükse yukarı, 5'ten küçükse aşağı yuvarlarız. Üç bin sekiz yüz kırk altıda onlar basamağı 4 olduğu için sayı üç bin sekiz yüze yuvarlanır." },
      { title: "Karşılaştırma", emoji: "⚖️", visual: "Basamak sayısı → en büyük basamak → sırayla", narration: "Sayıları karşılaştırırken önce basamak sayısına bakarız. Basamak sayısı fazla olan büyüktür. Eşitse en büyük basamaktan başlayarak rakamları karşılaştırırız." },
    ],
  },
  content: {
    lesson: {
      intro:
        "Şehirlerin nüfusları, stadyumdaki seyirci sayıları, bir yılda satılan kitaplar... Günlük hayatta binlerle ifade edilen pek çok sayı görürüz. Bu konuda altı basamağa kadar doğal sayıları okumayı, yazmayı, bölük ve basamaklarına ayırmayı, yuvarlamayı ve sıralamayı öğreneceğiz.",
      goals: [
        "4, 5 ve 6 basamaklı doğal sayıları okuyup yazabileceğim.",
        "Sayıların bölüklerini, basamaklarını ve basamak değerlerini belirtebileceğim.",
        "Doğal sayıları en yakın onluğa ve yüzlüğe yuvarlayabileceğim.",
        "Altı basamaklı sayıları karşılaştırıp sıralayabileceğim.",
      ],
      sections: [
        {
          heading: "Bölük ve basamak",
          body: "Sayıların rakamları sağdan sola **üçerli gruplara** ayrılır; her gruba **bölük** denir.\n\n- **Birler bölüğü:** birler, onlar, yüzler basamakları\n- **Binler bölüğü:** binler, on binler, yüz binler basamakları\n\nÖrnek: **372 914** → binler bölüğü: 372 · birler bölüğü: 914",
          important: "Bölükler arasında bir boşluk bırakmak sayıyı okumayı kolaylaştırır: 372914 yerine 372 914 yazarız.",
        },
        {
          heading: "Basamak değeri",
          body: "**372 914** sayısında:\n- 3 → yüz binler → **300 000**\n- 7 → on binler → **70 000**\n- 2 → binler → **2 000**\n- 9 → yüzler → **900**\n- 1 → onlar → **10**\n- 4 → birler → **4**\n\n372 914 = 300 000 + 70 000 + 2 000 + 900 + 10 + 4",
        },
        {
          heading: "Okuma ve yazma",
          body: "Önce **binler bölüğündeki** sayı okunur ve **\"bin\"** denir, ardından **birler bölüğü** okunur.\n- 48 205 → kırk sekiz bin iki yüz beş\n- 305 040 → üç yüz beş bin kırk\n- 100 000 → yüz bin",
          important: "Sıfır olan basamaklar okunmaz ama yazılırken mutlaka yazılır.",
        },
        {
          heading: "Yuvarlama",
          body: "- **En yakın onluğa** yuvarlarken **birler** basamağına bakılır.\n- **En yakın yüzlüğe** yuvarlarken **onlar** basamağına bakılır.\n\nBakılan rakam **0, 1, 2, 3, 4** ise aşağı; **5, 6, 7, 8, 9** ise yukarı yuvarlanır.\n- 25 467 → en yakın onluk: **25 470**\n- 3 846 → en yakın yüzlük: **3 800**\n- 18 352 → en yakın yüzlük: **18 400**",
        },
        {
          heading: "Karşılaştırma ve sıralama",
          body: "1. Basamak sayısı **fazla** olan sayı büyüktür: 100 000 > 99 999\n2. Basamak sayıları eşitse **en büyük basamaktan** başlanarak rakamlar karşılaştırılır: 65 432 > 65 423",
        },
      ],
      examples: [
        { question: "507 312 sayısının bölüklerini ve okunuşunu yazınız.", steps: ["Sağdan üçerli ayrılır: 507 | 312", "Binler bölüğü 507, birler bölüğü 312", "Okunuş: beş yüz yedi bin üç yüz on iki"], answer: "Binler bölüğü: 507, birler bölüğü: 312" },
        { question: "4 562 sayısını en yakın yüzlüğe yuvarlayınız.", steps: ["En yakın yüzlük için onlar basamağına bakılır: 6", "6 ≥ 5 olduğundan yukarı yuvarlanır."], answer: "4 600" },
        { question: "4, 0, 9, 1 ve 6 rakamlarını birer kez kullanarak beş basamaklı en küçük sayıyı yazınız.", steps: ["En büyük basamağa 0 yazılamaz; en küçük sıfırdan farklı rakam 1 yazılır.", "Kalan rakamlar küçükten büyüğe dizilir: 0, 4, 6, 9"], answer: "10 469" },
      ],
      dailyLife: [
        "Haberlerde şehir nüfusları çoğu zaman yuvarlanarak verilir.",
        "Bir arabanın kilometre sayacında 125 430 gibi altı basamaklı sayılar görürüz.",
        "Kitapların sayfa sayıları ve satış adetleri karşılaştırılırken sıralama yaparız.",
      ],
      summary: [
        "Rakamlar sağdan üçerli bölüklere ayrılır: birler bölüğü ve binler bölüğü.",
        "Altı basamaklı en küçük sayı 100 000, en büyük sayı 999 999'dur.",
        "Okurken önce binler bölüğü okunup 'bin' denir.",
        "Onluğa yuvarlarken birlere, yüzlüğe yuvarlarken onlara bakılır.",
        "Karşılaştırmada önce basamak sayısına, sonra en büyük basamağa bakılır.",
      ],
      selfCheck: ["620 015 sayısını okuyunuz.", "47 263 sayısında 7'nin basamak değeri kaçtır?", "8 349'u en yakın onluğa yuvarlayınız."],
      selfCheckAnswers: ["Altı yüz yirmi bin on beş", "7 000", "8 350"],
    },
    slides: [
      { title: "Altı Basamaklı Sayılar", emoji: "🔢", kind: "info", bullets: ["Bölükler", "Basamaklar", "Yuvarlama", "Sıralama"] },
      { title: "Bölük Tablosu", emoji: "📊", kind: "example", bullets: ["Binler bölüğü: 372", "Birler bölüğü: 914", "372 914"] },
      { title: "Okuma Sırrı", emoji: "🗣️", kind: "tip", bullets: ["Önce binler bölüğünü oku", "Sonra 'bin' de", "Sonra birler bölüğünü oku"] },
      { title: "Yuvarlama Kuralı", emoji: "🎯", kind: "info", bullets: ["0-4 → aşağı", "5-9 → yukarı", "Onluk için birlere, yüzlük için onlara bak"] },
      { title: "Karşılaştırma", emoji: "⚖️", kind: "example", bullets: ["Basamak sayısı fazla olan büyük", "Eşitse soldan başla", "65 432 > 65 423"] },
      { title: "Biliyor muydunuz?", emoji: "💡", kind: "fun", bullets: ["999 999'a 1 eklersek 1 000 000 (bir milyon) olur!", "Milyonlar bölüğü 5. sınıfta"] },
    ],
    conceptMap: {
      center: "Doğal Sayılar",
      branches: [
        { label: "Bölükler", items: ["Birler bölüğü", "Binler bölüğü"] },
        { label: "Basamaklar", items: ["Birler-onlar-yüzler", "Binler-on binler-yüz binler"] },
        { label: "Yuvarlama", items: ["Onluğa", "Yüzlüğe", "5 ve üstü yukarı"] },
        { label: "Sıralama", items: ["Basamak sayısı", "En büyük basamak"] },
      ],
    },
    infoCards: [
      { emoji: "🧺", front: "Bölük nedir?", back: "Sayının sağdan üçerli ayrılan rakam grubu." },
      { emoji: "🔝", front: "Altı basamaklı en küçük sayı?", back: "100 000 (yüz bin)" },
      { emoji: "🎯", front: "18 352 en yakın yüzlüğe?", back: "18 400 (onlar basamağı 5)" },
      { emoji: "⚖️", front: "100 000 mi büyük, 99 999 mu?", back: "100 000 – basamak sayısı daha fazla." },
    ],
    activities: {
      trueFalse: [
        { statement: "305 040 sayısı 'üç yüz beş bin kırk' diye okunur.", answer: true, explain: "Binler bölüğü 305, birler bölüğü 040." },
        { statement: "Altı basamaklı en büyük doğal sayı 999 999'dur.", answer: true, explain: "Bütün basamaklarda en büyük rakam 9 bulunur." },
        { statement: "3 846 en yakın yüzlüğe 3 900 olarak yuvarlanır.", answer: false, explain: "Onlar basamağı 4 < 5 → aşağı: 3 800." },
        { statement: "372 914 sayısında 7'nin basamak değeri 7 000'dir.", answer: false, explain: "7 on binler basamağında → 70 000." },
        { statement: "65 432 > 65 423", answer: true, explain: "Onlar basamağında 3 > 2." },
      ],
      matching: [
        { left: "Yüz bin", right: "100 000" },
        { left: "Kırk sekiz bin iki yüz beş", right: "48 205" },
        { left: "25 467 → en yakın onluk", right: "25 470" },
        { left: "18 352 → en yakın yüzlük", right: "18 400" },
        { left: "60 000 + 4 000 + 300 + 7", right: "64 307" },
      ],
      fillBlanks: [
        { text: "507 312 sayısının binler bölüğünde ___ yazar.", answer: "507", options: ["312", "507", "50"] },
        { text: "En yakın yüzlüğe yuvarlarken ___ basamağına bakılır.", answer: "onlar", options: ["birler", "onlar", "yüzler"] },
        { text: "9 999'dan sonra gelen sayı ___ 'dir.", answer: "10 000", options: ["9 990", "10 000", "99 999"] },
      ],
      wordSearch: { words: ["BÖLÜK", "BASAMAK", "YUVARLA", "BİNLER", "SIRALA", "DEĞER"], hint: "Doğal sayılar konusundaki kavramları bul!" },
      dragDrop: {
        categories: ["Aşağı yuvarlanır (yüzlüğe)", "Yukarı yuvarlanır (yüzlüğe)"],
        items: [
          { label: "3 846", category: "Aşağı yuvarlanır (yüzlüğe)" },
          { label: "12 412", category: "Aşağı yuvarlanır (yüzlüğe)" },
          { label: "7 049", category: "Aşağı yuvarlanır (yüzlüğe)" },
          { label: "18 352", category: "Yukarı yuvarlanır (yüzlüğe)" },
          { label: "4 562", category: "Yukarı yuvarlanır (yüzlüğe)" },
          { label: "29 975", category: "Yukarı yuvarlanır (yüzlüğe)" },
        ],
      },
      quiz: [
        { q: "Altı basamaklı en küçük doğal sayı?", options: ["100 000", "111 111", "10 000"], answer: 0 },
        { q: "Hangisi en büyük?", options: ["98 765", "100 001", "99 999"], answer: 1 },
        { q: "4 562 en yakın yüzlüğe?", options: ["4 500", "4 560", "4 600"], answer: 2 },
        { q: "Kaç bölüklü? 245 300", options: ["1", "2", "6"], answer: 1 },
      ],
    },
  },
  sources: [
    { title: "MEB Matematik Dersi Öğretim Programı (İlkokul ve Ortaokul 1-8. Sınıflar, 2018)", note: "Kazanım metinleri özetlenmiştir; kodlar programdan doğrulanacaktır." },
    { title: "Anlatım ve sorular Başarılı Beyinler ekibince özgün olarak hazırlanmıştır." },
  ],
  questions: questions(ID, 4, "4-matematik", [
    { pool: "tarama", d: "kolay", o: "M.4.1.1.1", q: "\"Yüz yirmi üç bin dört yüz elli altı\" sayısının rakamla yazılışı hangisidir?", a: ["123 456", "123 465", "132 456", "12 456"], c: 0, e: "Binler bölüğü: yüz yirmi üç → 123. Birler bölüğü: dört yüz elli altı → 456. Sayı: 123 456." },
    { pool: "tarama", d: "kolay", o: "M.4.1.1.1", q: "48 205 sayısının okunuşu hangisidir?", a: ["Kırk sekiz bin iki yüz elli", "Kırk sekiz bin iki yüz beş", "Dört yüz seksen iki bin beş", "Kırk sekiz bin yirmi beş"], c: 1, e: "Binler bölüğü 48 → kırk sekiz bin; birler bölüğü 205 → iki yüz beş." },
    { pool: "tarama", d: "kolay", o: "M.4.1.1.4", q: "Altı basamaklı en küçük doğal sayı hangisidir?", a: ["999 999", "100 000", "10 000", "111 111"], c: 1, e: "En büyük basamağa sıfırdan farklı en küçük rakam (1), diğerlerine 0 yazılır: 100 000." },
    { pool: "tarama", d: "orta", o: "M.4.1.1.2", q: "372 914 sayısında 7 rakamının basamak değeri kaçtır?", a: ["7", "700", "7 000", "70 000"], c: 3, e: "7 rakamı on binler basamağındadır; basamak değeri 70 000'dir." },
    { pool: "tarama", d: "orta", o: "M.4.1.1.3", q: "3 846 sayısı en yakın yüzlüğe yuvarlanırsa hangi sayı elde edilir?", a: ["3 800", "3 850", "3 900", "4 000"], c: 0, e: "Yüzlüğe yuvarlarken onlar basamağına bakılır: 4. 4 < 5 olduğundan aşağı yuvarlanır: 3 800." },
    { pool: "tarama", d: "orta", o: "M.4.1.1.3", q: "25 467 sayısı en yakın onluğa yuvarlanırsa hangi sayı elde edilir?", a: ["25 460", "25 470", "25 500", "25 000"], c: 1, e: "Onluğa yuvarlarken birler basamağına bakılır: 7 ≥ 5 → yukarı: 25 470." },
    { pool: "tarama", d: "orta", o: "M.4.1.1.2", q: "507 312 sayısının binler bölüğünde hangi sayı bulunur?", a: ["312", "507", "50", "7"], c: 1, e: "Sağdan üçerli ayırırız: 507 | 312. Soldaki grup binler bölüğüdür: 507." },
    { pool: "tarama", d: "zor", o: "M.4.1.1.4", q: "4, 0, 9, 1 ve 6 rakamlarını birer kez kullanarak yazılabilecek beş basamaklı en küçük sayı hangisidir?", a: ["01 469", "10 469", "14 069", "10 496"], c: 1, e: "En büyük basamağa 0 yazılamaz; 1 yazılır. Kalanlar küçükten büyüğe: 0, 4, 6, 9 → 10 469." },
    { pool: "tarama", d: "zor", o: "M.4.1.1.4", q: "65 432, 65 342, 56 432 ve 65 423 sayılarının büyükten küçüğe sıralanışı hangisidir?", a: ["65 432 > 65 423 > 65 342 > 56 432", "65 432 > 65 342 > 65 423 > 56 432", "56 432 > 65 432 > 65 423 > 65 342", "65 423 > 65 432 > 65 342 > 56 432"], c: 0, e: "On binlerde 6 > 5 → 56 432 en küçük. Kalanlarda yüzlere bakılır: 4, 3, 4. 65 432 ile 65 423'te onlara bakılır: 3 > 2." },
    { pool: "tarama", d: "zor", o: "M.4.1.1.3", q: "Hangi sayı en yakın yüzlüğe yuvarlandığında 4 500 olur?", a: ["4 449", "4 451", "4 550", "4 560"], c: 1, e: "4 451'in onlar basamağı 5 → yukarı yuvarlanır: 4 500. 4 449 → 4 400; 4 550 → 4 600; 4 560 → 4 600." },
    { pool: "tarama", d: "yeni-nesil", o: "M.4.1.1.3", q: "Bir futbol maçını 52 718 kişi izledi. Bir gazete bu sayıyı en yakın yüzlüğe yuvarlayarak yazdı. Gazetede hangi sayı yazmıştır?", a: ["52 700", "52 800", "52 720", "53 000"], c: 0, e: "Onlar basamağı 1 < 5 olduğundan aşağı yuvarlanır: 52 700." },
    { pool: "tarama", d: "yeni-nesil", o: "M.4.1.1.4", q: "Üç ilçenin nüfusları: A ilçesi 245 300, B ilçesi 254 030, C ilçesi 245 030. İlçelerin en kalabalıktan en az kalabalığa sıralanışı hangisidir?", a: ["B, A, C", "A, B, C", "B, C, A", "C, A, B"], c: 0, e: "On binlerde B'de 5, diğerlerinde 4 → B en kalabalık. A ve C'de yüzlere bakılır: 3 > 0 → A > C." },
    { pool: "degerlendirme", d: "kolay", o: "M.4.1.1.1", q: "305 040 sayısının okunuşu hangisidir?", a: ["Üç yüz beş bin kırk", "Üç yüz elli bin kırk", "Otuz beş bin dört yüz", "Üç yüz beş bin dört yüz"], c: 0, e: "305 | 040 → üç yüz beş bin kırk." },
    { pool: "degerlendirme", d: "kolay", o: "M.4.1.1.4", q: "Altı basamaklı en büyük doğal sayı hangisidir?", a: ["999 999", "100 000", "99 999", "1 000 000"], c: 0, e: "Altı basamağın hepsine en büyük rakam 9 yazılır." },
    { pool: "degerlendirme", d: "kolay", o: "M.4.1.1.2", q: "Altı basamaklı bir doğal sayıda kaç bölük vardır?", a: ["1", "2", "3", "6"], c: 1, e: "Altı rakam, üçerli iki gruba ayrılır: binler bölüğü ve birler bölüğü." },
    { pool: "degerlendirme", d: "orta", o: "M.4.1.1.2", q: "846 273 sayısının yüz binler basamağındaki rakam hangisidir?", a: ["8", "4", "6", "2"], c: 0, e: "Altı basamaklı sayıda en soldaki basamak yüz binler basamağıdır: 8." },
    { pool: "degerlendirme", d: "orta", o: "M.4.1.1.2", q: "60 000 + 4 000 + 300 + 7 işleminin sonucu hangi sayıdır?", a: ["64 307", "64 370", "6 437", "604 307"], c: 0, e: "6 on binlik, 4 binlik, 3 yüzlük, 0 onluk, 7 birlik: 64 307." },
    { pool: "degerlendirme", d: "orta", o: "M.4.1.1.4", q: "9 999'dan sonra gelen doğal sayı hangisidir?", a: ["9 990", "10 000", "99 999", "10 999"], c: 1, e: "9 999 + 1 = 10 000 (beş basamaklı en küçük sayı)." },
    { pool: "degerlendirme", d: "orta", o: "M.4.1.1.3", q: "18 352 sayısı en yakın yüzlüğe yuvarlanırsa hangi sayı elde edilir?", a: ["18 300", "18 350", "18 400", "18 000"], c: 2, e: "Onlar basamağı 5 → yukarı yuvarlanır: 18 400." },
    { pool: "degerlendirme", d: "orta", o: "M.4.1.1.4", q: "Aşağıdaki karşılaştırmalardan hangisi doğrudur?", a: ["70 089 > 70 098", "123 456 < 123 465", "99 999 > 100 000", "45 600 = 45 060"], c: 1, e: "123 456 ile 123 465'te onlar basamağına kadar eşit; onlarda 5 < 6 olduğundan doğru." },
    { pool: "degerlendirme", d: "zor", o: "M.4.1.1.2", q: "4 yüz binlik, 3 binlik ve 5 onluktan oluşan sayı hangisidir?", a: ["435 000", "403 050", "430 050", "400 350"], c: 1, e: "400 000 + 3 000 + 50 = 403 050. On binler, yüzler ve birler basamaklarına 0 yazılır." },
    { pool: "degerlendirme", d: "zor", o: "M.4.1.1.4", q: "Rakamları birbirinden farklı beş basamaklı en büyük çift doğal sayı hangisidir?", a: ["98 765", "98 764", "99 998", "98 754"], c: 1, e: "En büyük rakamlar 9, 8, 7, 6 sırayla yazılır. Birler basamağına kullanılmamış en büyük çift rakam (4) yazılır: 98 764." },
    { pool: "degerlendirme", d: "yeni-nesil", o: "M.4.1.1.3", q: "Bir sinema bir yılda 186 450 bilet sattı. Ayşe bu sayıyı önce en yakın onluğa, sonra en yakın yüzlüğe yuvarladı. Ayşe'nin bulduğu sayılar sırasıyla hangileridir?", a: ["186 450 ve 186 500", "186 460 ve 186 400", "186 400 ve 186 500", "186 500 ve 187 000"], c: 0, e: "Birler 0 → onluğa yuvarlanınca değişmez: 186 450. Onlar 5 → yüzlüğe yukarı: 186 500." },
    { pool: "degerlendirme", d: "yeni-nesil", o: "M.4.1.1.2", q: "Bir kasanın şifresi altı basamaklı bir sayıdır. Şifrenin binler bölüğünde 409, birler bölüğünde 060 yazmaktadır. Şifre hangisidir?", a: ["409 060", "49 060", "409 600", "940 060"], c: 0, e: "Binler bölüğü solda, birler bölüğü sağda yazılır: 409 060." },
  ]),
};
