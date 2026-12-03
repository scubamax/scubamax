import { questions, type FullTopic } from "../helpers";

const ID = "3-hb-trafik";

export const topic: FullTopic = {
  id: ID,
  summary: "Yaya ve yolcu olarak uymamız gereken trafik kuralları, trafik ışıkları ve güvenli okul yolu.",
  video: {
    scenes: [
      { title: "Trafik hepimizin!", emoji: "🚸", visual: "Yayalar · Yolcular · Sürücüler", narration: "Merhaba çocuklar! Her sabah okula giderken trafiğin bir parçası oluyoruz. Yürürken yaya, otobüste ya da arabada yolculuk ederken yolcuyuz. Bugün güvenliğimiz için uymamız gereken kuralları öğreneceğiz." },
      { title: "Trafik ışıkları", emoji: "🚦", visual: "🔴 Dur · 🟡 Hazırlan · 🟢 Geç", narration: "Trafik ışıkları yolun düzenini sağlar. Kırmızı ışık dur, sarı ışık hazırlan, yeşil ışık geç demektir. Yayalar için olan ışıklarda kırmızı yanarken bekleriz, yeşil yanınca dikkatlice geçeriz." },
      { title: "Yaya geçidi", emoji: "🦓", visual: "Beyaz çizgiler = Yaya geçidi", narration: "Yolda beyaz şeritler görürseniz orası yaya geçididir. Karşıya geçmek için yaya geçidini kullanırız. Geçmeden önce sola, sağa ve tekrar sola bakarız. Araçlar durduysa yürüyerek geçeriz, koşmayız." },
      { title: "Kaldırım bizim yolumuz", emoji: "🚶", visual: "Yayalar kaldırımda yürür", narration: "Yayalar kaldırımda yürür. Kaldırımda top oynamak, koşuşturmak tehlikelidir. Kaldırım yoksa yolun en kenarından, karşıdan gelen araçları görecek şekilde yürürüz." },
      { title: "Güvenli yolculuk", emoji: "🚗", visual: "Arka koltuk + emniyet kemeri", narration: "Arabada her zaman arka koltukta oturur ve emniyet kemerimizi takarız. Camdan kolumuzu ya da başımızı çıkarmayız. Okul servisinde de yerimizde oturur, kemerimizi takarız." },
      { title: "Kasksız olmaz!", emoji: "🚲", visual: "Bisiklet + kask + açık renk giysi", narration: "Bisiklete binerken mutlaka kask takarız. Akşamları açık renkli ve ışık yansıtan giysiler giyersek sürücüler bizi daha kolay görür." },
      { title: "Sen de anlat!", emoji: "🎨", visual: "Afiş · Slogan · Canlandırma", narration: "Öğrendiklerinizi bir afiş, slogan ya da kısa bir canlandırma ile arkadaşlarınıza ve ailenize anlatın. Unutmayın: kurallara uymak hayat kurtarır!" },
    ],
  },
  content: {
    lesson: {
      intro:
        "Okula yürüyerek, servisle ya da ailemizle arabayla gideriz. Her durumda trafiğin bir parçasıyız. Trafik kuralları hem bizim hem de çevremizdekilerin güvenliği içindir. Bu konuda yaya ve yolcu olarak uymamız gereken kuralları ve bu kuralları başkalarına nasıl anlatabileceğimizi öğreneceğiz.",
      goals: [
        "Trafik ışıklarının anlamlarını açıklayabileceğim.",
        "Yaya olarak güvenli yürüme ve karşıya geçme kurallarını uygulayabileceğim.",
        "Yolcu olarak güvenli yolculuk kurallarını uygulayabileceğim.",
        "Trafik kurallarının önemini anlatan özgün bir ürün (afiş, slogan, canlandırma) hazırlayabileceğim.",
      ],
      sections: [
        {
          heading: "Trafik ve trafikte bulunanlar",
          body: "Yayaların, yolcuların ve taşıtların yollardaki hareketine **trafik** denir.\n- **Yaya:** Yolda yürüyen kişi\n- **Yolcu:** Taşıtla yolculuk eden kişi\n- **Sürücü:** Taşıtı kullanan kişi",
        },
        {
          heading: "Trafik ışıkları",
          body: "- 🔴 **Kırmızı:** Dur\n- 🟡 **Sarı:** Hazırlan, dikkat et\n- 🟢 **Yeşil:** Geç\n\nYaya ışıklarında kırmızı yanarken **bekleriz**, yeşil yanınca etrafımızı kontrol edip **yürüyerek** geçeriz.",
          important: "Trafik polisi işaret veriyorsa, ışıklara değil polisin işaretlerine uyarız.",
        },
        {
          heading: "Yaya olarak güvenliğim",
          body: "- Kaldırımda yürürüm; kaldırımda oyun oynamam.\n- Karşıya **yaya geçidinden** veya ışıklardan geçerim.\n- Geçmeden önce **sola, sağa, tekrar sola** bakarım.\n- Park etmiş araçların arasından yola çıkmam.\n- Kaldırım yoksa yolun en kenarından, **karşıdan gelen araçları görecek** şekilde yürürüm.\n- Karanlıkta açık renkli, ışık yansıtan giysiler giyerim.",
        },
        {
          heading: "Yolcu olarak güvenliğim",
          body: "- Arabada **arka koltukta** oturur, **emniyet kemerimi** takarım.\n- Camdan başımı veya kolumu çıkarmam.\n- Sürücünün dikkatini dağıtmam.\n- Servis ve otobüse sırayla biner, araç tamamen durunca inerim.\n- Servisten indikten sonra servis uzaklaşmadan önünden ya da arkasından yola çıkmam.",
        },
        {
          heading: "Bisiklet ve diğer araçlar",
          body: "Bisiklet, paten veya kaykay kullanırken **kask**, dizlik ve dirseklik takarım. Bisikleti trafiğe kapalı ve güvenli alanlarda sürerim.",
        },
        {
          heading: "Kurallara uymanın önemi",
          body: "Trafik kuralları **kazaları önler**, **can güvenliğimizi** korur ve trafiğin **düzenli** akmasını sağlar. Öğrendiğimiz kuralları afiş, slogan, şiir veya canlandırma gibi ürünlerle çevremize anlatabiliriz.",
          important: "Acil bir durumda güvenli bir yerde durur, bir büyüğe haber verir ve 112 Acil Çağrı Merkezi'nin aranmasını sağlarız.",
        },
      ],
      examples: [
        { question: "Yaya ışığı yeşil yandı. Hemen koşarak geçmeli miyiz?", steps: ["Yeşil ışık geçebileceğimizi gösterir.", "Yine de araçların durduğunu kontrol ederiz.", "Koşmadan, yürüyerek geçeriz."], answer: "Hayır. Önce kontrol eder, sonra yürüyerek geçeriz." },
        { question: "Servisten indin ve yolun karşısına geçmen gerekiyor. Ne yaparsın?", steps: ["Servisin uzaklaşmasını beklerim.", "En yakın yaya geçidine giderim.", "Sola, sağa, sola bakıp güvenliyse geçerim."], answer: "Servis gittikten sonra yaya geçidinden kontrol ederek geçerim." },
      ],
      dailyLife: [
        "Okul önlerindeki 'okul geçidi' işaretleri sürücüleri yavaşlamaları için uyarır.",
        "Okul geçitlerinde görevli öğrenciler ve öğretmenler güvenli geçişe yardım eder.",
        "Ailece yolculuğa çıkmadan önce herkesin kemerini taktığını kontrol edebiliriz.",
      ],
      summary: [
        "Kırmızı dur, sarı hazırlan, yeşil geç.",
        "Yayalar kaldırımda yürür, karşıya yaya geçidinden geçer.",
        "Karşıya geçmeden önce sola, sağa, sola bakılır.",
        "Arabada arka koltukta oturup emniyet kemeri takılır.",
        "Bisiklette kask takılır.",
        "Kurallara uymak hayat kurtarır.",
      ],
      selfCheck: ["Yaya geçidi nasıl bir işaretle gösterilir?", "Arabada çocuklar nerede oturmalıdır?", "Polis ile ışık farklı işaret verirse kime uyarız?"],
      selfCheckAnswers: ["Yol üzerindeki beyaz çizgilerle (zebra çizgileri)", "Arka koltukta, emniyet kemeri takılı olarak", "Trafik polisine"],
    },
    slides: [
      { title: "Trafik Kuralları", emoji: "🚦", kind: "info", bullets: ["Yaya olarak", "Yolcu olarak", "Bisikletli olarak"] },
      { title: "Işıkların Dili", emoji: "🚥", kind: "info", bullets: ["🔴 Dur", "🟡 Hazırlan", "🟢 Geç"] },
      { title: "Karşıya Geçerken", emoji: "🦓", kind: "tip", bullets: ["Yaya geçidini kullan", "Sola – sağa – sola bak", "Koşma, yürü"] },
      { title: "Güvenli Yolculuk", emoji: "🚗", kind: "info", bullets: ["Arka koltuk", "Emniyet kemeri", "Camdan sarkma yok"] },
      { title: "Bisiklet", emoji: "🚲", kind: "info", bullets: ["Kask tak", "Güvenli alanda sür", "Açık renk giy"] },
      { title: "Afiş Fikri", emoji: "🎨", kind: "fun", bullets: ["\"Kırmızıda dur, yeşilde geç!\"", "\"Kemerini tak, hayatı yakala!\""] },
    ],
    conceptMap: {
      center: "Trafikte Güvenlik",
      branches: [
        { label: "Yaya", items: ["Kaldırım", "Yaya geçidi", "Sola-sağa-sola bak"] },
        { label: "Yolcu", items: ["Arka koltuk", "Emniyet kemeri"] },
        { label: "Işıklar", items: ["Kırmızı: dur", "Sarı: hazırlan", "Yeşil: geç"] },
        { label: "Bisiklet", items: ["Kask", "Güvenli alan"] },
      ],
    },
    infoCards: [
      { emoji: "🔴", front: "Kırmızı ışık ne demek?", back: "Dur! Yayalar ve taşıtlar bekler." },
      { emoji: "🦓", front: "Zebra çizgileri neyi gösterir?", back: "Yaya geçidini." },
      { emoji: "🚗", front: "Çocuklar arabada nerede oturur?", back: "Arka koltukta, emniyet kemeri takılı olarak." },
      { emoji: "👮", front: "Polis mi, ışık mı?", back: "Trafik polisi işaret veriyorsa polisin işaretine uyulur." },
    ],
    activities: {
      trueFalse: [
        { statement: "Yaya ışığı kırmızıyken yol boşsa geçebiliriz.", answer: false, explain: "Kırmızı ışıkta her zaman bekleriz." },
        { statement: "Bisiklet sürerken kask takmalıyız.", answer: true, explain: "Kask başımızı korur." },
        { statement: "Kaldırımda top oynamak güvenlidir.", answer: false, explain: "Top yola kaçabilir ve kazaya neden olabilir." },
        { statement: "Karşıya geçmeden önce sola, sağa ve tekrar sola bakarız.", answer: true, explain: "Önce bize en yakın şeritten gelen araçları kontrol ederiz." },
        { statement: "Arabada emniyet kemeri sadece uzun yolda takılır.", answer: false, explain: "Kemer her yolculukta takılır." },
      ],
      matching: [
        { left: "Kırmızı ışık", right: "Dur" },
        { left: "Sarı ışık", right: "Hazırlan" },
        { left: "Yeşil ışık", right: "Geç" },
        { left: "Bisiklet", right: "Kask" },
        { left: "Otomobil", right: "Emniyet kemeri" },
      ],
      fillBlanks: [
        { text: "Yayalar ___ yürür.", answer: "kaldırımda", options: ["kaldırımda", "taşıt yolunda", "yolun ortasında"] },
        { text: "Karşıya ___ geçidinden geçeriz.", answer: "yaya", options: ["yaya", "hemzemin", "otoyol"] },
        { text: "Acil durumlarda ___ aranır.", answer: "112", options: ["112", "100", "444"] },
      ],
      wordSearch: { words: ["YAYA", "KASK", "KEMER", "IŞIK", "GEÇİT", "YOLCU"], hint: "Trafik kelimelerini bul!" },
      dragDrop: {
        categories: ["Doğru davranış", "Yanlış davranış"],
        items: [
          { label: "Kemer takmak", category: "Doğru davranış" },
          { label: "Yaya geçidini kullanmak", category: "Doğru davranış" },
          { label: "Kask takmak", category: "Doğru davranış" },
          { label: "Camdan kol çıkarmak", category: "Yanlış davranış" },
          { label: "Kırmızıda geçmek", category: "Yanlış davranış" },
          { label: "Araç arasından yola çıkmak", category: "Yanlış davranış" },
        ],
      },
      quiz: [
        { q: "Yaya geçidinin diğer adı nedir?", options: ["Zebra geçidi", "Kaplan yolu", "Köprü"], answer: 0 },
        { q: "Hangi ışıkta dururuz?", options: ["Yeşil", "Kırmızı", "Mavi"], answer: 1 },
        { q: "Bisikletçinin en önemli koruyucusu?", options: ["Kask", "Şemsiye", "Çanta"], answer: 0 },
        { q: "Arabada çocukların yeri?", options: ["Ön koltuk", "Arka koltuk", "Bagaj"], answer: 1 },
      ],
    },
  },
  sources: [
    { title: "MEB TYMM – Hayat Bilgisi 3. Sınıf, Sağlığım ve Güvenliğim", url: "https://tymm.meb.gov.tr/hayat-bilgisi-dersi/unite/311" },
    { title: "Anlatım ve sorular Başarılı Beyinler ekibince özgün olarak hazırlanmıştır." },
  ],
  questions: questions(ID, 3, "3-hayat", [
    { pool: "tarama", d: "kolay", o: "HB.3.2.3", q: "Yaya ışığı hangi renkte yanarken karşıya geçebiliriz?", a: ["Kırmızı", "Yeşil", "Sarı", "Hiçbiri"], c: 1, e: "Yaya ışığı yeşil yanınca, araçların durduğunu kontrol ederek yürüyerek geçeriz." },
    { pool: "tarama", d: "kolay", o: "HB.3.2.3", q: "Yayalar yolda nerede yürümelidir?", a: ["Taşıt yolunda", "Kaldırımda", "Bisiklet yolunda", "Yolun ortasında"], c: 1, e: "Kaldırım yayalar için yapılmış güvenli yürüme alanıdır." },
    { pool: "tarama", d: "kolay", o: "HB.3.2.3", q: "Otomobille yolculuk ederken mutlaka ne yapmalıyız?", a: ["Cama yaslanmak", "Emniyet kemeri takmak", "Ayakta durmak", "Kapıyı açmak"], c: 1, e: "Emniyet kemeri olası bir kazada bizi korur; her yolculukta takılır." },
    { pool: "tarama", d: "orta", o: "HB.3.2.3", q: "Karşıya geçmeden önce hangi sırayla bakmalıyız?", a: ["Sola, sağa, tekrar sola", "Sadece sağa", "Yukarı ve aşağı", "Hiç bakmadan koşmalıyız"], c: 0, e: "Ülkemizde araçlar yolun sağından gider. Bize en yakın şeritten gelen araçlar soldan geldiği için önce sola, sonra sağa, sonra tekrar sola bakarız." },
    { pool: "tarama", d: "orta", o: "HB.3.2.3", q: "Aşağıdakilerden hangisi yanlış bir davranıştır?", a: ["Serviste yerinde oturmak", "Kaldırımda top oynamak", "Yaya geçidini kullanmak", "Bisiklette kask takmak"], c: 1, e: "Kaldırımda oynanan top yola kaçabilir; çocuk peşinden koşarsa kaza olabilir." },
    { pool: "tarama", d: "orta", o: "HB.3.2.3", q: "Yaya ışığı olmayan bir yerde karşıya nereden geçmeliyiz?", a: ["Virajdan", "Beyaz çizgili yaya geçidinden", "İki aracın arasından", "Yolun en geniş yerinden"], c: 1, e: "Yaya geçitleri sürücülerin yaya beklediği güvenli geçiş yerleridir." },
    { pool: "tarama", d: "orta", o: "HB.3.2.3", q: "Trafik ışığında sarı ışık ne anlama gelir?", a: ["Geç", "Hazırlan, dikkat et", "Park et", "Hızlan"], c: 1, e: "Sarı ışık, ışığın değişeceğini haber verir: hazırlan ve dikkat et." },
    { pool: "tarama", d: "zor", o: "HB.3.2.2", q: "Okul servisinden indikten sonra yolun karşısına geçmek için hangisi doğrudur?", a: ["Servisin hemen önünden geçmek", "Servis uzaklaştıktan sonra yaya geçidinden kontrol ederek geçmek", "Servisin arkasından koşarak geçmek", "Yolun ortasında servisin gitmesini beklemek"], c: 1, e: "Servis duruyorken arkasındaki ya da önündeki yol görünmez; araçlar da seni göremez. Servis gidince yaya geçidinden geçilir." },
    { pool: "tarama", d: "zor", o: "HB.3.2.2", q: "Aşağıdakilerden hangisi trafikte güvenliğimizi TEHLİKEYE atar?", a: ["Karanlıkta ışık yansıtan giysi giymek", "Araç penceresinden kolunu çıkarmak", "Emniyet kemeri takmak", "Kaldırımda yürümek"], c: 1, e: "Pencereden çıkarılan kol başka araçlara veya direklere çarpabilir." },
    { pool: "tarama", d: "zor", o: "HB.3.2.3", q: "Kaldırımı olmayan bir yolda nasıl yürümeliyiz?", a: ["Yolun ortasından", "Yolun en kenarından, karşıdan gelen araçları görecek şekilde", "Arkamızdan gelen araçlara sırtımızı dönerek", "Koşarak"], c: 1, e: "Kaldırım yoksa yolun en kenarında, karşıdan gelen araçları görebileceğimiz şekilde yürürüz; böylece tehlikeyi erken fark ederiz." },
    { pool: "tarama", d: "yeni-nesil", o: "HB.3.2.2", q: "Zeynep okul yolunda şunları yaptı: 1) Kırmızı yaya ışığında yol boş diye geçti. 2) Yaya geçidinde sola, sağa, sola bakıp geçti. 3) Kaldırımda arkadaşıyla kovalamaca oynadı. Zeynep'in hangi davranışı doğrudur?", a: ["Yalnız 1", "Yalnız 2", "1 ve 2", "2 ve 3"], c: 1, e: "Kırmızıda geçmek ve kaldırımda koşuşturmak tehlikelidir. Yalnızca 2. davranış doğrudur." },
    { pool: "tarama", d: "yeni-nesil", o: "HB.3.2.3", q: "Sınıf, trafik kurallarına uymanın önemini anlatan bir afiş hazırlıyor. Hangi slogan afişe uygundur?", a: ["\"Kırmızıda dur, yeşilde geç!\"", "\"Acelen varsa kırmızıda da geç!\"", "\"Kemer sadece uzun yolda takılır!\"", "\"Kask sadece büyüklere gerekir!\""], c: 0, e: "Yalnızca A seçeneği doğru bir kuralı anlatır. Diğerleri yanlış ve tehlikeli davranışları özendirir." },
    { pool: "degerlendirme", d: "kolay", o: "HB.3.2.3", q: "Yaya ışığı kırmızı yanıyorsa ne yaparız?", a: ["Hemen geçeriz.", "Durup bekleriz.", "Koşarak geçeriz.", "Yolun ortasında bekleriz."], c: 1, e: "Kırmızı ışık 'dur' demektir; kaldırımda bekleriz." },
    { pool: "degerlendirme", d: "kolay", o: "HB.3.2.3", q: "Bisiklet sürerken hangisini takmalıyız?", a: ["Kulaklık", "Kask", "Güneş gözlüğü", "Şapka"], c: 1, e: "Kask düşme ve kazalarda başımızı korur." },
    { pool: "degerlendirme", d: "kolay", o: "HB.3.2.3", q: "Yol üzerindeki beyaz ve kalın çizgiler neyi gösterir?", a: ["Otoparkı", "Yaya geçidini", "Bisiklet yolunu", "Otobüs durağını"], c: 1, e: "Bu çizgiler yaya geçidini (zebra geçidi) gösterir." },
    { pool: "degerlendirme", d: "orta", o: "HB.3.2.3", q: "Çocuklar arabada nerede ve nasıl oturmalıdır?", a: ["Ön koltukta", "Arka koltukta, emniyet kemeri takılı", "Sürücünün kucağında", "Bagajda"], c: 1, e: "Çocuklar için en güvenli yer arka koltuktur ve kemer mutlaka takılmalıdır." },
    { pool: "degerlendirme", d: "orta", o: "HB.3.2.3", q: "Otobüste yolculuk ederken hangisi doğru davranıştır?", a: ["Sırayla binip tutunmak", "Kapının önünde durmak", "Sürücüyle sürekli konuşmak", "Cama vurmak"], c: 0, e: "Sırayla binmek ve tutunmak düşmeyi ve kazaları önler." },
    { pool: "degerlendirme", d: "orta", o: "HB.3.2.3", q: "Trafik ışıkları ile trafik polisi farklı işaret veriyorsa kime uyarız?", a: ["Işıklara", "Trafik polisine", "Diğer yayalara", "Hiçbirine"], c: 1, e: "Trafik görevlisinin işaretleri ışıklardan önce gelir." },
    { pool: "degerlendirme", d: "orta", o: "HB.3.2.3", q: "Aşağıdakilerden hangisi trafik kurallarına uymanın sonuçlarından biri DEĞİLDİR?", a: ["Kazaları azaltır.", "Can güvenliğini sağlar.", "Trafiği düzenler.", "Yolculuğu tehlikeli hâle getirir."], c: 3, e: "Kurallara uymak yolculuğu güvenli hâle getirir, tehlikeli değil." },
    { pool: "degerlendirme", d: "orta", o: "HB.3.2.2", q: "Akşam karanlığında yürürken sürücülerin bizi görmesi için ne yapmalıyız?", a: ["Koyu renk giymeliyiz.", "Açık renkli, ışık yansıtan giysiler giymeliyiz.", "Yolun ortasından yürümeliyiz.", "Koşmalıyız."], c: 1, e: "Açık renkler ve ışık yansıtıcılar araç farlarında parlar, bizi görünür kılar." },
    { pool: "degerlendirme", d: "zor", o: "HB.3.2.2", q: "Park etmiş iki aracın arasından yola çıkmak neden tehlikelidir?", a: ["Sürücüler bizi, biz de gelen araçları göremeyiz.", "Yol kirli olabilir.", "Park etmek yasaktır.", "Hiçbir tehlikesi yoktur."], c: 0, e: "Park etmiş araçlar görüşü kapatır; gelen sürücü yayayı son anda fark eder." },
    { pool: "degerlendirme", d: "zor", o: "HB.3.2.2", q: "Okul yolunda bir trafik kazası gördün. Hangisini yapmalısın?", a: ["Kaza yerine koşarak yaklaşmak", "Güvenli bir yerde durup bir büyüğe haber vermek ve 112'nin aranmasını sağlamak", "Fotoğraf çekmek için yola çıkmak", "Yaralıyı tek başına taşımaya çalışmak"], c: 1, e: "Kendi güvenliğimizi koruyarak bir yetişkine haber veririz; 112 Acil Çağrı Merkezi aranır." },
    { pool: "degerlendirme", d: "yeni-nesil", o: "HB.3.2.2", q: "Ali okula iki yoldan gidebilir. A yolunda yaya geçidi ve trafik ışığı var ama 2 dakika daha uzun. B yolu kısa ama karşıya geçmek için geçit yok. Ali hangi yolu seçmelidir?", a: ["B yolunu, çünkü daha kısa", "A yolunu, çünkü güvenli geçiş için ışık ve geçit var", "Fark etmez", "B yolunu koşarak"], c: 1, e: "Güvenlik zamandan önemlidir. Yaya geçidi ve ışık olan yol daha güvenlidir." },
    { pool: "degerlendirme", d: "yeni-nesil", o: "HB.3.2.3", q: "Sınıfınız 'Güvenli Okul Yolu' kampanyası düzenliyor. Hangi ürün hem kurallara uygun hem de etkili olur?", a: ["Doğru davranışları gösteren afiş ve kısa bir canlandırma", "Kırmızı ışıkta geçmeyi gösteren video", "Kaldırımda top oynama yarışması", "Kemersiz yolculuğu anlatan şarkı"], c: 0, e: "Doğru davranışları gösteren afiş ve canlandırma, kuralların önemini çevremize anlatmanın uygun yoludur." },
  ]),
};
