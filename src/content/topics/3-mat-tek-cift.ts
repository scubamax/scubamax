import { questions, type FullTopic } from "../helpers";

const ID = "3-mat-tek-cift";

export const topic: FullTopic = {
  id: ID,
  summary: "Sayıları tek ve çift olarak ayırma; tek ve çift sayıların toplamlarındaki kuralı keşfetme.",
  video: {
    scenes: [
      { title: "İkişer ikişer eşleşelim", emoji: "👫", visual: "● ● | ● ● | ● ● → 6 eşleşir, artan yok", narration: "Merhaba çocuklar! Altı arkadaşımızı ikişer ikişer eşleştirelim. Herkesin bir eşi oldu, kimse açıkta kalmadı. Böyle sayılara çift sayı diyoruz." },
      { title: "Biri açıkta kaldı!", emoji: "🙋", visual: "● ● | ● ● | ● ● | ● → 7'de 1 artan var", narration: "Şimdi yedi arkadaşımızı eşleştirelim. Üç çift oluştu ama bir arkadaşımız açıkta kaldı. İkişerli gruplanınca bir tanesi artan sayılara tek sayı diyoruz." },
      { title: "Birler basamağına bak!", emoji: "🔍", visual: "Çift: 0, 2, 4, 6, 8 · Tek: 1, 3, 5, 7, 9", narration: "Büyük bir sayının tek mi çift mi olduğunu anlamak için sadece birler basamağına bakarız. Birler basamağında 0, 2, 4, 6 ya da 8 varsa sayı çifttir. 1, 3, 5, 7 ya da 9 varsa sayı tektir." },
      { title: "Örnekler", emoji: "🧮", visual: "348 → 8 → ÇİFT · 527 → 7 → TEK", narration: "Üç yüz kırk sekiz sayısının birler basamağında 8 var, o hâlde çifttir. Beş yüz yirmi yedi sayısının birler basamağında 7 var, o hâlde tektir." },
      { title: "Toplamların sırrı", emoji: "✨", visual: "Ç + Ç = Ç · T + T = Ç · T + Ç = T", narration: "Şimdi bir keşif yapalım. İki çift sayıyı topladığımızda sonuç hep çift çıkıyor. İki tek sayıyı topladığımızda artan birler birleşip eş oluyor, sonuç yine çift! Ama bir tek ile bir çifti toplarsak bir tane açıkta kalır, sonuç tek olur." },
      { title: "Haydi deneyelim!", emoji: "⭐", visual: "15 + 22 = 37 → TEK", narration: "On beş tek, yirmi iki çift. Toplamları otuz yedi, yani tek. Kuralımız işe yaradı! Şimdi etkinliklerle kendinizi deneyin." },
    ],
  },
  content: {
    lesson: {
      intro:
        "Sınıfta eş olmak için ikişer ikişer gruplandığınızda bazen herkes bir eş bulur, bazen bir kişi açıkta kalır. Bu durum sayıların tek veya çift olmasıyla ilgilidir. Bu konuda sayıları tek ve çift olarak ayırmayı ve toplamlarında gizlenen kuralı keşfetmeyi öğreneceğiz.",
      goals: [
        "Bir sayının tek mi çift mi olduğunu belirleyebileceğim.",
        "Tek ve çift sayıları sınıflandırabileceğim.",
        "Tek ve çift sayıların toplamlarının tek mi çift mi olacağını tahmin edebileceğim.",
      ],
      sections: [
        {
          heading: "Çift sayılar",
          body: "İkişer ikişer gruplandığında **hiç artmayan** sayılara **çift sayı** denir.\n\nBirler basamağı **0, 2, 4, 6, 8** olan sayılar çifttir.\n- 14, 36, 250, 798",
          important: "0 da bir çift sayıdır.",
        },
        {
          heading: "Tek sayılar",
          body: "İkişer ikişer gruplandığında **1 tane artan** sayılara **tek sayı** denir.\n\nBirler basamağı **1, 3, 5, 7, 9** olan sayılar tektir.\n- 21, 43, 305, 999",
        },
        {
          heading: "Sadece birler basamağına bak!",
          body: "Sayı ne kadar büyük olursa olsun tek ya da çift olduğunu **birler basamağı** söyler.\n- 734 → birler 4 → çift\n- 861 → birler 1 → tek",
          important: "Yüzler veya onlar basamağındaki rakamlar sayının tek ya da çift olmasını değiştirmez.",
        },
        {
          heading: "Ardışık sayılar",
          body: "Sayılar **tek, çift, tek, çift...** diye sırayla dizilir. Bu yüzden ardışık iki sayıdan biri tek ise diğeri çifttir.\n- 25 (tek) → 26 (çift) → 27 (tek)",
        },
        {
          heading: "Toplamlardaki kural",
          body: "- **Çift + Çift = Çift** → 4 + 6 = 10\n- **Tek + Tek = Çift** → 3 + 5 = 8 (artan ikiler birleşip eş olur)\n- **Tek + Çift = Tek** → 3 + 4 = 7",
          important: "Bu kuralı işlemi yapmadan sonucu tahmin etmek ve sonucunu kontrol etmek için kullanabilirsin.",
        },
      ],
      examples: [
        { question: "457 sayısı tek midir, çift midir?", steps: ["Birler basamağına bakılır: 7", "7 tek rakamdır."], answer: "457 tek sayıdır." },
        { question: "40 ile 50 arasındaki çift sayıları yazınız.", steps: ["41'den 49'a kadar olan sayılara bakılır.", "Birler basamağı 2, 4, 6, 8 olanlar seçilir."], answer: "42, 44, 46, 48" },
        { question: "23 + 18 işlemini yapmadan sonucun tek mi çift mi olduğunu bulunuz.", steps: ["23 tek, 18 çifttir.", "Tek + Çift = Tek"], answer: "Sonuç tektir (23 + 18 = 41)." },
      ],
      dailyLife: [
        "Ayakkabı, çorap ve eldiven çift olarak satılır; sayıları hep çifttir.",
        "Birçok sokakta evlerin bir tarafı tek, diğer tarafı çift numaralıdır.",
        "Takımları ikişerli eşleştirirken öğrenci sayısı tekse bir kişi açıkta kalır.",
      ],
      summary: [
        "Çift sayılar ikişerli gruplanınca artmaz; birler basamağı 0, 2, 4, 6, 8'dir.",
        "Tek sayılar ikişerli gruplanınca 1 artar; birler basamağı 1, 3, 5, 7, 9'dur.",
        "Tek-çift olmayı yalnızca birler basamağı belirler.",
        "Ç + Ç = Ç, T + T = Ç, T + Ç = T.",
      ],
      selfCheck: ["508 tek mi çift mi?", "35 ile 41 arasındaki tek sayıları yaz.", "17 + 19 toplamı tek mi çift mi?"],
      selfCheckAnswers: ["Çift (birler 8)", "37, 39", "Çift (Tek + Tek = Çift; 36)"],
    },
    slides: [
      { title: "Tek mi, Çift mi?", emoji: "🎲", kind: "info", bullets: ["İkişer ikişer grupla", "Artan yoksa ÇİFT", "1 artarsa TEK"] },
      { title: "Çift Rakamlar", emoji: "🟦", kind: "info", bullets: ["0 · 2 · 4 · 6 · 8", "Örnek: 36, 250, 798"] },
      { title: "Tek Rakamlar", emoji: "🟧", kind: "info", bullets: ["1 · 3 · 5 · 7 · 9", "Örnek: 21, 305, 999"] },
      { title: "Dedektif İpucu", emoji: "🔍", kind: "tip", bullets: ["Sadece birler basamağına bak!", "734 → 4 → çift", "861 → 1 → tek"] },
      { title: "Toplam Kuralları", emoji: "✨", kind: "example", bullets: ["Ç + Ç = Ç (4 + 6 = 10)", "T + T = Ç (3 + 5 = 8)", "T + Ç = T (3 + 4 = 7)"] },
      { title: "Günlük Hayatta", emoji: "🧦", kind: "fun", bullets: ["Çoraplar çift çift satılır", "Sokakta bir taraf tek, bir taraf çift numaralı"] },
    ],
    conceptMap: {
      center: "Tek ve Çift Sayılar",
      branches: [
        { label: "Çift", items: ["Artan yok", "0, 2, 4, 6, 8", "14, 250"] },
        { label: "Tek", items: ["1 artar", "1, 3, 5, 7, 9", "21, 305"] },
        { label: "İpucu", items: ["Birler basamağına bak"] },
        { label: "Toplamlar", items: ["Ç+Ç=Ç", "T+T=Ç", "T+Ç=T"] },
      ],
    },
    infoCards: [
      { emoji: "🟦", front: "Çift sayı nedir?", back: "İkişerli gruplanınca hiç artmayan sayı. Birler basamağı 0, 2, 4, 6 veya 8'dir." },
      { emoji: "🟧", front: "Tek sayı nedir?", back: "İkişerli gruplanınca 1 artan sayı. Birler basamağı 1, 3, 5, 7 veya 9'dur." },
      { emoji: "0️⃣", front: "0 tek mi çift mi?", back: "0 çift sayıdır." },
      { emoji: "➕", front: "Tek + Tek = ?", back: "Çift! Artan iki tane bir birleşip eş olur." },
    ],
    activities: {
      trueFalse: [
        { statement: "128 çift sayıdır.", answer: true, explain: "Birler basamağı 8'dir." },
        { statement: "İki tek sayının toplamı tek sayıdır.", answer: false, explain: "Tek + Tek = Çift. Örnek: 5 + 7 = 12." },
        { statement: "Bir sayının tek veya çift olduğunu yüzler basamağı belirler.", answer: false, explain: "Birler basamağı belirler." },
        { statement: "0 çift sayıdır.", answer: true, explain: "0 ikişerli gruplanınca artan olmaz." },
        { statement: "Ardışık iki sayıdan biri tek ise diğeri çifttir.", answer: true, explain: "Sayılar tek, çift, tek, çift diye sıralanır." },
      ],
      matching: [
        { left: "Çift + Çift", right: "Çift" },
        { left: "Tek + Çift", right: "Tek" },
        { left: "347", right: "Tek sayı" },
        { left: "590", right: "Çift sayı" },
        { left: "Birler basamağı 5", right: "Tek sayı olur" },
      ],
      fillBlanks: [
        { text: "Birler basamağı 6 olan sayılar ___ sayıdır.", answer: "çift", options: ["tek", "çift"] },
        { text: "13 + 21 toplamı ___ sayıdır.", answer: "çift", options: ["tek", "çift"] },
        { text: "45'ten sonra gelen ilk tek sayı ___ 'dir.", answer: "47", options: ["46", "47", "49"] },
      ],
      wordSearch: { words: ["TEK", "ÇİFT", "BİRLER", "TOPLAM", "EŞ", "ARTAN"], hint: "Tek-çift konusunun anahtar kelimelerini bul!" },
      dragDrop: {
        categories: ["Tek sayılar", "Çift sayılar"],
        items: [
          { label: "17", category: "Tek sayılar" },
          { label: "402", category: "Çift sayılar" },
          { label: "99", category: "Tek sayılar" },
          { label: "250", category: "Çift sayılar" },
          { label: "631", category: "Tek sayılar" },
          { label: "88", category: "Çift sayılar" },
        ],
      },
      quiz: [
        { q: "Hangisi çift sayıdır?", options: ["77", "54", "39"], answer: 1 },
        { q: "Tek + Çift = ?", options: ["Tek", "Çift", "Sıfır"], answer: 0 },
        { q: "Bir sınıfta 21 öğrenci var. İkişerli eş olunca kaç kişi açıkta kalır?", options: ["0", "1", "2"], answer: 1 },
        { q: "Hangisi tek sayıdır?", options: ["460", "318", "905"], answer: 2 },
      ],
    },
  },
  sources: [
    { title: "MEB TYMM – İlkokul Matematik 3. Sınıf, Tema 1", url: "https://tymm.meb.gov.tr/ilkokul-matematik-dersi/unite/249" },
    { title: "Anlatım ve sorular Başarılı Beyinler ekibince özgün olarak hazırlanmıştır." },
  ],
  questions: questions(ID, 3, "3-matematik", [
    { pool: "tarama", d: "kolay", o: "MAT.3.1.5", q: "Aşağıdakilerden hangisi çift sayıdır?", a: ["37", "51", "84", "99"], c: 2, e: "84'ün birler basamağı 4'tür; 4 çift olduğundan 84 çift sayıdır." },
    { pool: "tarama", d: "kolay", o: "MAT.3.1.5", q: "Aşağıdakilerden hangisi tek sayıdır?", a: ["120", "346", "578", "793"], c: 3, e: "793'ün birler basamağı 3'tür; tek sayıdır." },
    { pool: "tarama", d: "kolay", o: "MAT.3.1.5", q: "Bir sayının tek mi çift mi olduğunu anlamak için hangi basamağına bakarız?", a: ["Yüzler", "Onlar", "Birler", "Bütün basamaklar"], c: 2, e: "Tek-çift olmayı yalnızca birler basamağındaki rakam belirler." },
    { pool: "tarama", d: "orta", o: "MAT.3.1.6", q: "İki çift sayının toplamı için hangisi her zaman doğrudur?", a: ["Tek sayıdır", "Çift sayıdır", "Sıfırdır", "Bazen tek bazen çifttir"], c: 1, e: "Çift + Çift = Çift. Örnek: 4 + 6 = 10, 12 + 8 = 20." },
    { pool: "tarama", d: "orta", o: "MAT.3.1.6", q: "15 + 22 işleminin sonucu için hangisi doğrudur?", a: ["Çift sayıdır", "Tek sayıdır", "40'tan büyüktür", "30'dan küçüktür"], c: 1, e: "15 tek, 22 çift. Tek + Çift = Tek. Sonuç 37'dir." },
    { pool: "tarama", d: "orta", o: "MAT.3.1.5", q: "40 ile 50 arasında kaç tane çift sayı vardır?", a: ["4", "5", "6", "10"], c: 0, e: "40 ile 50 arasındaki çift sayılar: 42, 44, 46, 48. Toplam 4 tane (40 ve 50 'arasında' sayılmaz)." },
    { pool: "tarama", d: "orta", o: "MAT.3.1.6", q: "7 + 9 gibi iki tek sayının toplamı için hangisi her zaman doğrudur?", a: ["Tek sayıdır", "Çift sayıdır", "10'dan büyüktür", "5'in katıdır"], c: 1, e: "Her tek sayıda 1 artan vardır. İki artan birleşince eş olur. Tek + Tek = Çift (7 + 9 = 16)." },
    { pool: "tarama", d: "zor", o: "MAT.3.1.5", q: "2, 5 ve 8 rakamlarını birer kez kullanarak yazılabilecek üç basamaklı en büyük tek sayı hangisidir?", a: ["852", "825", "582", "285"], c: 1, e: "Tek olması için birler basamağına 5 yazılmalı. Kalan 8 ve 2'den büyüğü yüzlere: 825." },
    { pool: "tarama", d: "zor", o: "MAT.3.1.6", q: "Mert bir tek sayı ile bir çift sayıyı topladı. Mert'in bulduğu sonuç hangisi olabilir?", a: ["48", "60", "73", "100"], c: 2, e: "Tek + Çift = Tek. Seçeneklerde tek olan tek sayı 73'tür." },
    { pool: "tarama", d: "zor", o: "MAT.3.1.5", q: "3☐ iki basamaklı bir çift sayıdır. ☐ yerine kaç farklı rakam yazılabilir?", a: ["4", "5", "6", "10"], c: 1, e: "Birler basamağına 0, 2, 4, 6, 8 yazılabilir: 5 farklı rakam (30, 32, 34, 36, 38)." },
    { pool: "tarama", d: "yeni-nesil", o: "MAT.3.1.5", q: "27 kişilik bir sınıfta öğrenciler ikişerli eş olacaktır. Bu durumla ilgili hangisi doğrudur?", a: ["Herkesin eşi olur çünkü 27 çifttir.", "27 tek olduğu için 1 öğrenci eşsiz kalır.", "2 öğrenci eşsiz kalır.", "3 öğrenci eşsiz kalır."], c: 1, e: "27'nin birler basamağı 7'dir, tek sayıdır. İkişerli gruplanınca 13 çift oluşur, 1 öğrenci artar." },
    { pool: "tarama", d: "yeni-nesil", o: "MAT.3.1.6", q: "Ece 14 kırmızı ve 11 mavi boncuk aldı. Bütün boncukları ikişer ikişer gruplarsa ne olur?", a: ["Hiç boncuk artmaz.", "1 boncuk artar.", "2 boncuk artar.", "3 boncuk artar."], c: 1, e: "14 çift, 11 tek; Çift + Tek = Tek. 14 + 11 = 25 tek sayıdır, ikişerli gruplanınca 1 boncuk artar." },
    { pool: "degerlendirme", d: "kolay", o: "MAT.3.1.5", q: "Aşağıdakilerden hangisi çift sayıdır?", a: ["105", "211", "330", "447"], c: 2, e: "330'un birler basamağı 0'dır, çift sayıdır." },
    { pool: "degerlendirme", d: "kolay", o: "MAT.3.1.5", q: "Birler basamağındaki rakam hangisi olursa sayı tek olur?", a: ["0", "4", "7", "8"], c: 2, e: "Birler basamağı 1, 3, 5, 7, 9 olan sayılar tektir." },
    { pool: "degerlendirme", d: "kolay", o: "MAT.3.1.5", q: "10 ile 20 arasındaki tek sayılar hangi seçenekte doğru verilmiştir?", a: ["11, 13, 15, 17, 19", "12, 14, 16, 18", "10, 12, 14", "11, 12, 13"], c: 0, e: "10 ile 20 arasında birler basamağı tek olan sayılar: 11, 13, 15, 17, 19." },
    { pool: "degerlendirme", d: "orta", o: "MAT.3.1.5", q: "0 sayısı için hangisi doğrudur?", a: ["Tek sayıdır.", "Çift sayıdır.", "Ne tek ne çifttir.", "Hem tek hem çifttir."], c: 1, e: "0 ikişerli gruplandığında artan olmaz; 0 çift sayıdır." },
    { pool: "degerlendirme", d: "orta", o: "MAT.3.1.6", q: "Aşağıdakilerden hangisi yanlıştır?", a: ["Çift + Çift = Çift", "Tek + Tek = Çift", "Tek + Çift = Tek", "Tek + Tek = Tek"], c: 3, e: "İki tek sayının toplamı çifttir (3 + 5 = 8). 'Tek + Tek = Tek' yanlıştır." },
    { pool: "degerlendirme", d: "orta", o: "MAT.3.1.5", q: "25'ten sonra gelen ilk çift sayı kaçtır?", a: ["24", "26", "27", "28"], c: 1, e: "25'ten hemen sonra 26 gelir ve birler basamağı 6 olduğu için çifttir." },
    { pool: "degerlendirme", d: "orta", o: "MAT.3.1.5", q: "Ardışık iki sayıdan biri tek sayı ise diğeri için ne söylenebilir?", a: ["Çift sayıdır.", "Tek sayıdır.", "Sıfırdır.", "Her zaman 10'dur."], c: 0, e: "Sayılar tek, çift, tek, çift diye ardışık sıralanır; tek sayının hemen önü ve arkası çifttir." },
    { pool: "degerlendirme", d: "orta", o: "MAT.3.1.6", q: "18 + ☐ toplamının sonucu tek sayıdır. ☐ yerine hangisi yazılabilir?", a: ["2", "6", "9", "12"], c: 2, e: "18 çifttir. Sonucun tek olması için çift sayıya tek sayı eklenmelidir: 9. (18 + 9 = 27)" },
    { pool: "degerlendirme", d: "zor", o: "MAT.3.1.6", q: "Üç tek sayı toplanırsa (örneğin 1 + 3 + 5) sonuç için ne söylenebilir?", a: ["Her zaman çifttir.", "Her zaman tektir.", "Bazen tek bazen çifttir.", "Her zaman 9'dur."], c: 1, e: "İlk iki tek sayının toplamı çifttir (T + T = Ç). Bu çift sayıya bir tek daha eklenince Ç + T = T olur." },
    { pool: "degerlendirme", d: "zor", o: "MAT.3.1.5", q: "50 ile 60 arasında olan ve rakamlarının toplamı 8 olan tek sayı hangisidir?", a: ["52", "53", "55", "62"], c: 1, e: "53: 5 + 3 = 8 ve birler basamağı 3 olduğundan tektir. 52 çift, 55'in rakamları toplamı 10, 62 aralıkta değil." },
    { pool: "degerlendirme", d: "yeni-nesil", o: "MAT.3.1.5", q: "Bir sokakta sağdaki evlerin kapı numaraları çift, soldakilerin numaraları tektir. 47 numaralı ev hangi taraftadır?", a: ["Sağ tarafta", "Sol tarafta", "İki tarafta da", "Bilinemez"], c: 1, e: "47'nin birler basamağı 7'dir, tek sayıdır. Tek numaralar sol taraftadır." },
    { pool: "degerlendirme", d: "yeni-nesil", o: "MAT.3.1.6", q: "Bir oyunda iki zar atılıp gelen sayılar toplanıyor. Toplam çiftse Ece, tekse Can puan alıyor. Önce 3 ve 5, sonra 4 ve 1 geliyor. Puanları sırasıyla kimler alır?", a: ["Ece, Ece", "Ece, Can", "Can, Ece", "Can, Can"], c: 1, e: "3 + 5 = 8 (T + T = Ç) → Ece. 4 + 1 = 5 (Ç + T = T) → Can." },
  ]),
};
