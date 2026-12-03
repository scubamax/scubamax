import { questions, type FullTopic } from "../helpers";

const ID = "3-fen-maddenin-halleri";

export const topic: FullTopic = {
  id: ID,
  summary: "Katı, sıvı ve gaz hâlindeki maddeleri tanıma ve özelliklerine göre sınıflandırma.",
  video: {
    scenes: [
      { title: "Çevremizdeki maddeler", emoji: "🌍", visual: "Kitap, su, hava… Hepsi madde!", narration: "Merhaba genç bilim insanları! Etrafımıza bakalım: masa, su şişesi, soluduğumuz hava... Bunların hepsi maddedir. Maddeler katı, sıvı ve gaz olmak üzere üç hâlde bulunabilir." },
      { title: "Katılar", emoji: "🧱", visual: "Taş · Kalem · Buz → Belirli şekilleri vardır", narration: "Taş, kalem ve buz katıdır. Katıların belirli bir şekli vardır. Bir kalemi bardağa koysak da masaya koysak da şekli değişmez. Katıları elimizle tutabiliriz." },
      { title: "Sıvılar", emoji: "💧", visual: "Su · Süt · Zeytinyağı → Akar, kabın şeklini alır", narration: "Su, süt ve zeytinyağı sıvıdır. Sıvılar akar ve konuldukları kabın şeklini alır. Aynı suyu uzun bir bardağa ya da geniş bir kâseye dökersek şekli değişir ama miktarı değişmez." },
      { title: "Gazlar", emoji: "🎈", visual: "Hava · Su buharı → Bulunduğu yeri tamamen doldurur", narration: "Balonun içindeki hava ve kaynayan sudan çıkan su buharı gazdır. Gazlar bulundukları yerin tamamını doldurur. Çoğunu göremeyiz ama balonu şişirdiğimizde varlığını hissederiz." },
      { title: "Suyun üç hâli", emoji: "❄️", visual: "Buz (katı) · Su (sıvı) · Su buharı (gaz)", narration: "Su, üç hâlde de bulunabilen harika bir maddedir. Buz katı, musluktan akan su sıvı, kaynayan sudan yükselen su buharı ise gaz hâlindedir." },
      { title: "Sınıflandırma zamanı!", emoji: "🗂️", visual: "Katı | Sıvı | Gaz kutuları", narration: "Şimdi çevrenizdeki maddeleri katı, sıvı ve gaz olarak sınıflandırma zamanı. Etkinlik bölümünde bu maddeleri doğru kutulara yerleştirin!" },
    ],
  },
  content: {
    lesson: {
      intro:
        "Kahvaltı masasını düşünelim: peynir ve ekmek katı, çay ve süt sıvı, çaydanlıktan yükselen buhar ise gazdır. Çevremizdeki her şey maddedir ve maddeler farklı hâllerde bulunur. Bu konuda maddeleri hâllerine göre tanıyıp sınıflandıracağız.",
      goals: [
        "Maddelerin katı, sıvı ve gaz hâllerini tanıyabileceğim.",
        "Her hâlin temel özelliklerini açıklayabileceğim.",
        "Çevremdeki maddeleri hâllerine göre sınıflandırabileceğim.",
      ],
      sections: [
        {
          heading: "Madde nedir?",
          body: "Kütlesi olan ve yer kaplayan her şey **madde**dir. Kitap, su, hava ve hatta bizim vücudumuz maddeden oluşur.",
        },
        {
          heading: "Katı maddeler",
          body: "- **Belirli bir şekilleri** vardır.\n- Konuldukları kabın şeklini almazlar.\n- Elle tutulabilirler.\n\nÖrnekler: taş, kitap, silgi, buz, demir, tahta.",
          important: "Kum ve şeker kaba dökülünce kabın şeklini alıyor gibi görünür; ama her bir tanenin kendine ait şekli vardır. Bu yüzden kum ve şeker katıdır.",
        },
        {
          heading: "Sıvı maddeler",
          body: "- **Akarlar.**\n- Konuldukları **kabın şeklini alırlar**.\n- Kabın şekli değişse de **miktarları değişmez**.\n\nÖrnekler: su, süt, zeytinyağı, sirke, meyve suyu, bal.",
        },
        {
          heading: "Gaz maddeler",
          body: "- Bulundukları **yerin tamamını doldururlar**.\n- Belirli bir şekilleri yoktur.\n- Çoğu gözle görülmez.\n\nÖrnekler: hava, oksijen, su buharı, doğal gaz, balonun içindeki hava.",
          important: "Bir odaya sıkılan parfümün kokusu kısa sürede her yere yayılır, çünkü gazlar bulundukları ortamı doldurur.",
        },
        {
          heading: "Suyun üç hâli",
          body: "Su doğada üç hâlde de bulunur:\n- **Buz** → katı\n- **Su** → sıvı\n- **Su buharı** → gaz",
        },
      ],
      examples: [
        { question: "Silgi, süt, hava ve cetveli hâllerine göre ayırınız.", steps: ["Belirli şekli olanlar: silgi, cetvel → katı", "Akan ve kabın şeklini alan: süt → sıvı", "Bulunduğu yeri dolduran: hava → gaz"], answer: "Katı: silgi, cetvel · Sıvı: süt · Gaz: hava" },
        { question: "Bir bardak suyu geniş bir kâseye boşaltırsak ne değişir?", steps: ["Su sıvıdır, kabın şeklini alır.", "Hiç su dökülmediyse miktar aynı kalır."], answer: "Suyun şekli değişir, miktarı değişmez." },
      ],
      dailyLife: [
        "Bisiklet lastiğine pompa ile hava (gaz) doldururuz.",
        "Annemiz yemek yaparken sıvı yağı tencerenin şeklini alacak şekilde dökeriz.",
        "Buzdolabındaki buz kalıpları katı hâldeki sudur.",
      ],
      summary: [
        "Maddeler katı, sıvı ve gaz hâlinde bulunur.",
        "Katıların belirli şekli vardır.",
        "Sıvılar akar ve kabın şeklini alır.",
        "Gazlar bulundukları yerin tamamını doldurur.",
        "Su; buz, su ve su buharı olarak üç hâlde bulunur.",
      ],
      selfCheck: ["Bal hangi hâldedir?", "Balonun içini dolduran madde hangi hâldedir?", "Şeker katı mıdır?"],
      selfCheckAnswers: ["Sıvı", "Gaz (hava)", "Evet. Her şeker tanesinin belirli bir şekli vardır."],
    },
    slides: [
      { title: "Maddenin Hâlleri", emoji: "🔬", kind: "info", bullets: ["Katı 🧱", "Sıvı 💧", "Gaz 🎈"] },
      { title: "Katılar", emoji: "🧱", kind: "info", bullets: ["Belirli şekli var", "Elle tutulur", "Taş, kalem, buz"] },
      { title: "Sıvılar", emoji: "💧", kind: "info", bullets: ["Akar", "Kabın şeklini alır", "Su, süt, bal"] },
      { title: "Gazlar", emoji: "🎈", kind: "info", bullets: ["Bulunduğu yeri doldurur", "Çoğu görünmez", "Hava, su buharı"] },
      { title: "Suyun 3 Hâli", emoji: "❄️", kind: "example", bullets: ["Buz → katı", "Su → sıvı", "Su buharı → gaz"] },
      { title: "Dikkat!", emoji: "⚠️", kind: "tip", bullets: ["Kum ve şeker katıdır.", "Her tanenin kendi şekli vardır."] },
    ],
    conceptMap: {
      center: "Maddenin Hâlleri",
      branches: [
        { label: "Katı", items: ["Belirli şekil", "Taş, buz"] },
        { label: "Sıvı", items: ["Akar", "Kabın şeklini alır", "Su, süt"] },
        { label: "Gaz", items: ["Yeri doldurur", "Hava, su buharı"] },
        { label: "Su", items: ["Buz", "Su", "Su buharı"] },
      ],
    },
    infoCards: [
      { emoji: "🧱", front: "Katıların özelliği?", back: "Belirli bir şekilleri vardır, kabın şeklini almazlar." },
      { emoji: "💧", front: "Sıvıların özelliği?", back: "Akarlar ve konuldukları kabın şeklini alırlar." },
      { emoji: "🎈", front: "Gazların özelliği?", back: "Bulundukları yerin tamamını doldururlar." },
      { emoji: "🏖️", front: "Kum katı mı, sıvı mı?", back: "Katıdır! Her kum tanesinin kendi şekli vardır." },
    ],
    activities: {
      trueFalse: [
        { statement: "Süt bulunduğu kabın şeklini alır.", answer: true, explain: "Süt sıvıdır; sıvılar kabın şeklini alır." },
        { statement: "Hava katı bir maddedir.", answer: false, explain: "Hava gazdır." },
        { statement: "Buz, suyun katı hâlidir.", answer: true, explain: "Su donunca buz olur." },
        { statement: "Gazlar bulundukları yerin yalnızca bir kısmını doldurur.", answer: false, explain: "Gazlar bulundukları yerin tamamını doldurur." },
        { statement: "Kum katı bir maddedir.", answer: true, explain: "Her kum tanesinin belirli bir şekli vardır." },
      ],
      matching: [
        { left: "Taş", right: "Katı" },
        { left: "Zeytinyağı", right: "Sıvı" },
        { left: "Su buharı", right: "Gaz" },
        { left: "Belirli şekli vardır", right: "Katılar" },
        { left: "Bulunduğu yeri doldurur", right: "Gazlar" },
      ],
      fillBlanks: [
        { text: "Sıvılar konuldukları kabın ___ alır.", answer: "şeklini", options: ["rengini", "şeklini", "kokusunu"] },
        { text: "Suyun gaz hâline ___ denir.", answer: "su buharı", options: ["buz", "su buharı", "yağmur"] },
        { text: "Balonun içindeki hava ___ hâldedir.", answer: "gaz", options: ["katı", "sıvı", "gaz"] },
      ],
      wordSearch: { words: ["KATI", "SIVI", "GAZ", "BUZ", "HAVA", "MADDE"], hint: "Maddenin hâlleriyle ilgili kelimeleri bul!" },
      dragDrop: {
        categories: ["Katı", "Sıvı", "Gaz"],
        items: [
          { label: "Kitap", category: "Katı" },
          { label: "Buz", category: "Katı" },
          { label: "Süt", category: "Sıvı" },
          { label: "Bal", category: "Sıvı" },
          { label: "Hava", category: "Gaz" },
          { label: "Su buharı", category: "Gaz" },
        ],
      },
      quiz: [
        { q: "Hangisi sıvıdır?", options: ["Elma", "Ayran", "Taş"], answer: 1 },
        { q: "Bisiklet lastiğine ne doldururuz?", options: ["Su", "Hava", "Kum"], answer: 1 },
        { q: "Hangisi katıdır?", options: ["Şeker", "Limonata", "Oksijen"], answer: 0 },
        { q: "Kaynayan sudan yükselen buhar hangi hâldedir?", options: ["Katı", "Sıvı", "Gaz"], answer: 2 },
      ],
    },
  },
  sources: [
    { title: "MEB TYMM – Fen Bilimleri 3. Sınıf, 4. Ünite", url: "https://tymm.meb.gov.tr/fen-bilimleri-dersi/unite/334" },
    { title: "Anlatım ve sorular Başarılı Beyinler ekibince özgün olarak hazırlanmıştır." },
  ],
  questions: questions(ID, 3, "3-fen", [
    { pool: "tarama", d: "kolay", o: "FB.3.4.1", q: "Aşağıdakilerden hangisi katı bir maddedir?", a: ["Süt", "Taş", "Hava", "Meyve suyu"], c: 1, e: "Taşın belirli bir şekli vardır, katıdır. Süt ve meyve suyu sıvı, hava gazdır." },
    { pool: "tarama", d: "kolay", o: "FB.3.4.1", q: "Aşağıdakilerden hangisi sıvı bir maddedir?", a: ["Kalem", "Silgi", "Zeytinyağı", "Buz"], c: 2, e: "Zeytinyağı akar ve kabın şeklini alır; sıvıdır." },
    { pool: "tarama", d: "kolay", o: "FB.3.4.1", q: "Aşağıdakilerden hangisi gaz hâlindedir?", a: ["Balonun içindeki hava", "Kum", "Su", "Tahta"], c: 0, e: "Hava gazdır ve balonun içini tamamen doldurur." },
    { pool: "tarama", d: "orta", o: "FB.3.4.1", q: "\"Akar, konulduğu kabın şeklini alır ve kabın yalnızca dolu kısmını kaplar.\" Bu özellikler hangi hâldeki maddeye aittir?", a: ["Katı", "Sıvı", "Gaz", "Hiçbiri"], c: 1, e: "Sıvılar akar ve kabın şeklini alır. Gazlar ise kabın tamamını doldurur." },
    { pool: "tarama", d: "orta", o: "FB.3.4.1", q: "Buz, su ve su buharı ile ilgili hangisi doğrudur?", a: ["Üçü farklı maddelerdir.", "Aynı maddenin farklı hâlleridir.", "Üçü de katıdır.", "Üçü de gazdır."], c: 1, e: "Buz (katı), su (sıvı) ve su buharı (gaz), suyun üç farklı hâlidir." },
    { pool: "tarama", d: "orta", o: "FB.3.4.1", q: "Aşağıdakilerden hangisi gazların bir özelliğidir?", a: ["Belirli bir şekilleri vardır.", "Bulundukları yerin tamamını doldururlar.", "Elle tutulabilirler.", "Makasla kesilebilirler."], c: 1, e: "Gazlar bulundukları yerin tamamını doldurur." },
    { pool: "tarama", d: "orta", o: "FB.3.4.1", q: "Hangi grupta yalnızca katı maddeler vardır?", a: ["Taş, kitap, buz", "Su, süt, taş", "Hava, su, buz", "Ayran, kalem, buhar"], c: 0, e: "Taş, kitap ve buzun belirli şekilleri vardır; üçü de katıdır." },
    { pool: "tarama", d: "zor", o: "FB.3.4.1", q: "Kum bir bardağa döküldüğünde bardağın şeklini alıyor gibi görünür. Kum için hangisi doğrudur?", a: ["Sıvıdır, çünkü akar.", "Katıdır, çünkü her tanesinin belirli bir şekli vardır.", "Gazdır, çünkü bardağı doldurur.", "Hem sıvı hem gazdır."], c: 1, e: "Kum çok küçük katı tanelerden oluşur. Her tanenin kendi şekli vardır, bu yüzden kum katıdır." },
    { pool: "tarama", d: "zor", o: "FB.3.4.1", q: "Odanın bir köşesine sıkılan parfümün kokusu kısa sürede odanın her yerinden duyulur. Bu durum hangi bilgiyle açıklanır?", a: ["Sıvılar akar.", "Gazlar bulundukları ortamı doldurur.", "Katıların şekli değişmez.", "Sıvılar kabın şeklini alır."], c: 1, e: "Parfüm havaya karışarak gaz hâlinde yayılır; gazlar bulundukları ortamın tamamını doldurur." },
    { pool: "tarama", d: "zor", o: "FB.3.4.1", q: "Uzun bir bardaktaki suyun tamamı geniş bir kâseye boşaltılıyor. Su için hangisi doğrudur?", a: ["Şekli değişir, miktarı değişmez.", "Miktarı azalır.", "Katılaşır.", "Gaz hâline geçer."], c: 0, e: "Sıvılar kabın şeklini alır. Su dökülmediği için miktarı aynı kalır." },
    { pool: "tarama", d: "yeni-nesil", o: "FB.3.4.1", q: "Bir öğrenci üç maddeyi inceleyip tablo hazırladı. X: Kabın şeklini almaz, kabı doldurmaz. Y: Kabın şeklini alır, kabı tamamen doldurmaz. Z: Kabın şeklini alır, kabı tamamen doldurur. X, Y ve Z sırasıyla hangi hâldedir?", a: ["Katı, sıvı, gaz", "Sıvı, katı, gaz", "Gaz, sıvı, katı", "Katı, gaz, sıvı"], c: 0, e: "Şekli değişmeyen X katı; kabın şeklini alıp kabın bir kısmını kaplayan Y sıvı; kabın tamamını dolduran Z gazdır." },
    { pool: "tarama", d: "yeni-nesil", o: "FB.3.4.1", q: "Ayşe inik olan bisiklet lastiğini pompayla şişirdi. Lastiğe doldurulan madde ve özelliği hangi seçenekte doğru verilmiştir?", a: ["Sıvı – akar", "Gaz – bulunduğu yeri doldurur", "Katı – belirli şekli vardır", "Sıvı – kabın şeklini alır"], c: 1, e: "Lastiğe hava doldurulur. Hava gazdır ve lastiğin içini tamamen doldurur." },
    { pool: "degerlendirme", d: "kolay", o: "FB.3.4.1", q: "Aşağıdakilerden hangisi sıvıdır?", a: ["Demir", "Tuz", "Sirke", "Tebeşir"], c: 2, e: "Sirke akar ve kabın şeklini alır; sıvıdır. Tuz tanecikleri katıdır." },
    { pool: "degerlendirme", d: "kolay", o: "FB.3.4.1", q: "Katı maddelerin özelliği hangisidir?", a: ["Belirli bir şekilleri vardır.", "Akarlar.", "Bulundukları ortamı doldururlar.", "Kabın şeklini alırlar."], c: 0, e: "Katıların belirli bir şekli vardır." },
    { pool: "degerlendirme", d: "kolay", o: "FB.3.4.1", q: "Suyun katı hâline ne ad verilir?", a: ["Buhar", "Buz", "Sis", "Yağmur"], c: 1, e: "Su donunca buz olur; buz suyun katı hâlidir." },
    { pool: "degerlendirme", d: "orta", o: "FB.3.4.1", q: "Aşağıdaki eşleştirmelerden hangisi yanlıştır?", a: ["Tahta – katı", "Bal – sıvı", "Oksijen – gaz", "Süt – gaz"], c: 3, e: "Süt sıvıdır; 'Süt – gaz' eşleştirmesi yanlıştır." },
    { pool: "degerlendirme", d: "orta", o: "FB.3.4.1", q: "Hangi madde bulunduğu kabın şeklini almaz?", a: ["Su", "Hava", "Taş", "Ayran"], c: 2, e: "Taş katıdır; şekli kaptan kaba değişmez." },
    { pool: "degerlendirme", d: "orta", o: "FB.3.4.1", q: "Kaynayan suyun bir kısmı su buharına dönüşür. Su buharı hangi hâldedir?", a: ["Katı", "Sıvı", "Gaz", "Hem katı hem sıvı"], c: 2, e: "Su buharı suyun gaz hâlidir." },
    { pool: "degerlendirme", d: "orta", o: "FB.3.4.1", q: "Silgi, süt, hava, cetvel ve limonatadan kaç tanesi katıdır?", a: ["1", "2", "3", "4"], c: 1, e: "Katı olanlar silgi ve cetveldir (2 tane). Süt ve limonata sıvı, hava gazdır." },
    { pool: "degerlendirme", d: "zor", o: "FB.3.4.1", q: "Farklı şekillerdeki üç kaba eşit miktarda su konuldu. Bu deneyde hangi gözlem yapılır?", a: ["Su her kapta farklı şekil alır.", "Su miktarı her kapta değişir.", "Su katılaşır.", "Su kapları tamamen doldurur."], c: 0, e: "Sıvılar kabın şeklini alır; miktar aynı kalır ama şekil kaba göre değişir." },
    { pool: "degerlendirme", d: "zor", o: "FB.3.4.1", q: "Aşağıdakilerden hangisi gaz hâlinde bir maddeye örnek DEĞİLDİR?", a: ["Mutfaktaki doğal gaz", "Soluduğumuz hava", "Gazozdaki kabarcıklar", "Gaz yağı"], c: 3, e: "Gaz yağı adında 'gaz' geçse de akan ve kabın şeklini alan sıvı bir yakıttır." },
    { pool: "degerlendirme", d: "zor", o: "FB.3.4.1", q: "Aşağıdakilerden hangisi hem sıvılar hem de gazlar için doğrudur?", a: ["Belirli şekilleri yoktur, bulundukları kabın şeklini alırlar.", "Elle tutulabilirler.", "Belirli şekilleri vardır.", "Hepsi gözle görülmez."], c: 0, e: "Sıvıların da gazların da belirli şekli yoktur; bulundukları kabın şeklini alırlar. Ama sıvılar kabın bir kısmını, gazlar tamamını doldurur." },
    { pool: "degerlendirme", d: "yeni-nesil", o: "FB.3.4.1", q: "Balona hava üflendiğinde balon her yöne doğru şişer. Bu gözlemden hangi sonuç çıkarılabilir?", a: ["Hava katıdır.", "Gazlar bulundukları yeri her yönde doldurur.", "Sıvılar akar.", "Balonun içi boştur."], c: 1, e: "Hava gazdır ve balonun içini her yönde doldurduğu için balon her yöne şişer." },
    { pool: "degerlendirme", d: "yeni-nesil", o: "FB.3.4.1", q: "Ahmet buzluktan çıkardığı buz kalıbını mutfak tezgâhında unuttu. Bir süre sonra kalıpta hangi madde bulunur ve bu madde hangi hâldedir?", a: ["Su – sıvı", "Buz – katı", "Su buharı – gaz", "Taş – katı"], c: 0, e: "Sıcak ortamda buz erir ve sıvı hâldeki suya dönüşür." },
  ]),
};
