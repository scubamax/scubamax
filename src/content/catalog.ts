// Sınıf / ders / ünite / konu haritası (başlangıç içeriği)
// 3. sınıf: Türkiye Yüzyılı Maarif Modeli (tymm.meb.gov.tr, 2026 güncellemeleri)
// 4. sınıf: 2026-2027'de uygulanan mevcut MEB programları (Maarif'e 2027-2028'de geçmesi bekleniyor)
import type { Grade, Outcome, Subject, Topic, Unit } from "@/lib/types";

export const grades: Grade[] = [
  {
    id: 3,
    name: "3. Sınıf",
    description: "Maarif Modeli programına uygun Matematik, Fen Bilimleri, Hayat Bilgisi, Türkçe ve İngilizce.",
    color: "blue",
    sort: 1,
  },
  {
    id: 4,
    name: "4. Sınıf",
    description: "Matematik, Fen Bilimleri, Sosyal Bilgiler, Türkçe, İngilizce, Trafik Güvenliği ve İnsan Hakları.",
    color: "purple",
    sort: 2,
  },
];

const MAARIF = "Türkiye Yüzyılı Maarif Modeli öğretim programı (2026-2027'de 3. sınıfta uygulanıyor).";
const ESKI =
  "2026-2027'de 4. sınıfta uygulanan mevcut MEB öğretim programı. 4. sınıfın Maarif Modeli'ne 2027-2028'de geçmesi bekleniyor.";

export const subjects: Subject[] = [
  { id: "3-matematik", gradeId: 3, name: "Matematik", icon: "🔢", color: "blue", program: "maarif-2024", programNote: MAARIF, sort: 1 },
  { id: "3-fen", gradeId: 3, name: "Fen Bilimleri", icon: "🔬", color: "green", program: "maarif-2024", programNote: MAARIF, sort: 2 },
  { id: "3-hayat", gradeId: 3, name: "Hayat Bilgisi", icon: "🏡", color: "orange", program: "maarif-2024", programNote: MAARIF, sort: 3 },
  { id: "3-turkce", gradeId: 3, name: "Türkçe", icon: "📖", color: "red", program: "maarif-2024", programNote: MAARIF, sort: 4 },
  {
    id: "3-ingilizce",
    gradeId: 3,
    name: "İngilizce",
    icon: "🌍",
    color: "purple",
    program: "meb-2018",
    programNote:
      "Maarif Modeli 3. sınıf İngilizce programına henüz erişilemedi; üniteler MEB İngilizce programından (2018) alındı ve doğrulanacak.",
    sort: 5,
  },
  { id: "4-matematik", gradeId: 4, name: "Matematik", icon: "🔢", color: "blue", program: "meb-2018", programNote: ESKI, sort: 1 },
  { id: "4-fen", gradeId: 4, name: "Fen Bilimleri", icon: "🔬", color: "green", program: "meb-2018", programNote: ESKI, sort: 2 },
  { id: "4-sosyal", gradeId: 4, name: "Sosyal Bilgiler", icon: "🗺️", color: "orange", program: "meb-2018", programNote: ESKI, sort: 3 },
  { id: "4-turkce", gradeId: 4, name: "Türkçe", icon: "📖", color: "red", program: "meb-2018", programNote: ESKI, sort: 4 },
  { id: "4-ingilizce", gradeId: 4, name: "İngilizce", icon: "🌍", color: "purple", program: "meb-2018", programNote: ESKI, sort: 5 },
  { id: "4-trafik", gradeId: 4, name: "Trafik Güvenliği", icon: "🚦", color: "yellow", program: "meb-2018", programNote: ESKI, sort: 6 },
  {
    id: "4-ihvd",
    gradeId: 4,
    name: "İnsan Hakları, Yurttaşlık ve Demokrasi",
    icon: "🤝",
    color: "teal",
    program: "meb-2018",
    programNote: ESKI,
    sort: 7,
  },
];

const TYMM = "https://tymm.meb.gov.tr";

type UnitDef = {
  id: string;
  name: string;
  sourceUrl?: string;
  topics: { id: string; title: string; summary?: string; outcomes: Outcome[] }[];
};

function o(code: string, text: string, verified = true): Outcome {
  return { code, text, verified };
}
function u(code: string, text: string): Outcome {
  return { code, text, verified: false };
}

const unitDefs: Record<string, UnitDef[]> = {
  "3-matematik": [
    {
      id: "3-mat-t1",
      name: "Sayılar ve Nicelikler (1)",
      sourceUrl: `${TYMM}/ilkokul-matematik-dersi/unite/249`,
      topics: [
        {
          id: "3-mat-1000e-kadar-sayilar",
          title: "1000'e Kadar Sayılar ve Çözümleme",
          summary: "Üç basamaklı sayıları okuma, yazma, basamak değerlerine ayırma ve sıralama.",
          outcomes: [
            o("MAT.3.1.1", "Niceliklerin büyüklüğüne karşılık gelen 1000'e kadar sayıların temsillerinden yararlanabilme"),
            o("MAT.3.1.2", "1000'e kadar sayıları çözümleyebilme"),
            o("MAT.3.1.3", "Sayıları sıralayabilme"),
          ],
        },
        {
          id: "3-mat-ritmik-sayma",
          title: "Ritmik Saymalar",
          outcomes: [o("MAT.3.1.4", "İleriye ve geriye doğru ritmik sayabilme")],
        },
        {
          id: "3-mat-tek-cift",
          title: "Tek ve Çift Sayılar",
          summary: "Sayıları tek ve çift olarak ayırma; tek ve çift sayıların toplamlarındaki kuralı keşfetme.",
          outcomes: [
            o("MAT.3.1.5", "Sayıları tek ve çift olarak sınıflandırabilme"),
            o("MAT.3.1.6", "Tek ve çift sayıların toplamları üzerine tümevarımsal akıl yürütebilme"),
          ],
        },
        {
          id: "3-mat-oruntuler",
          title: "Sayı ve Şekil Örüntüleri",
          outcomes: [o("MAT.3.1.7", "Sayı ve şekil örüntülerine dayalı çıkarım yapabilme")],
        },
        {
          id: "3-mat-tahmin",
          title: "Nesne Sayısını Tahmin Etme",
          outcomes: [o("MAT.3.1.8", "Bir çokluktaki ilişkilerden yararlanarak 100'e kadar nesne sayısını tahmin edebilme")],
        },
      ],
    },
    {
      id: "3-mat-t2",
      name: "Sayılar ve Nicelikler (2)",
      sourceUrl: `${TYMM}/ilkokul-matematik-dersi/unite/254`,
      topics: [
        {
          id: "3-mat-kesirler",
          title: "Bütün, Yarım, Çeyrek ve Birim Kesirler",
          outcomes: [
            o("MAT.3.1.9", "Bütün, yarım ve çeyreğin kesirle gösterimi için modelleri kullanabilme"),
            o("MAT.3.1.10", "Bütünü eş parçalara ayırarak birim kesir olarak çözümleyebilme"),
            o("MAT.3.1.11", "Kesirde pay ile payda arasındaki ilişkiyi çözümleyebilme"),
          ],
        },
        {
          id: "3-mat-zaman",
          title: "Zaman Ölçme",
          outcomes: [
            o("MAT.3.1.12", "Analog ve dijital saatte zamanı okuyabilme ve yazabilme"),
            o("MAT.3.1.13", "Zaman ölçü birimlerini çözümleyebilme"),
            o("MAT.3.1.14", "Olayların oluş sürelerini tahmin ederek yargıda bulunabilme"),
          ],
        },
        {
          id: "3-mat-uzunluk-kutle",
          title: "Uzunluk ve Kütle Ölçme",
          outcomes: [o("MAT.3.1.15", "Uzunluk ve kütle birimleri arasındaki ilişkileri kullanabilme")],
        },
        {
          id: "3-mat-paralar",
          title: "Paralarımız",
          outcomes: [o("MAT.3.1.16", "Madenî ve kâğıt paraları değerlerine göre ilişkilendirebilme")],
        },
      ],
    },
    {
      id: "3-mat-t3",
      name: "İşlemlerden Cebirsel Düşünmeye",
      sourceUrl: `${TYMM}/ilkokul-matematik-dersi/unite/264`,
      topics: [
        {
          id: "3-mat-toplama-cikarma",
          title: "Toplama ve Çıkarma İşlemleri",
          outcomes: [
            o("MAT.3.2.1", "Toplama ve çıkarma sonuçlarını tahmin ederek ve zihinden işlemle muhakeme edebilme"),
            o("MAT.3.2.2", "Toplama ve çıkarma işlemlerini çözümleyebilme"),
          ],
        },
        {
          id: "3-mat-carpma-bolme",
          title: "Çarpma ve Bölme İşlemleri",
          outcomes: [
            o("MAT.3.2.3", "Çarpma ve bölme sonuçlarını tahmin ederek ve zihinden işlemle muhakeme edebilme"),
            o("MAT.3.2.4", "Çarpma ve bölme işlemlerini çözümleyebilme"),
          ],
        },
        {
          id: "3-mat-problemler",
          title: "Dört İşlem Problemleri ve Eşitlik",
          outcomes: [
            o("MAT.3.2.5", "Dört işlem gerektiren yönergeleri takip ederek yorumlayabilme"),
            o("MAT.3.2.6", "Dört işlem gerektiren günlük yaşam problemlerini çözebilme"),
            o("MAT.3.2.7", "Dört işlem gerektiren problem durumlarını yapılandırabilme"),
            o("MAT.3.2.8", "Dört işlem bağlamında eşitliğin farklı anlamlarını yorumlayabilme"),
          ],
        },
      ],
    },
    {
      id: "3-mat-t4",
      name: "Nesnelerin Geometrisi (1)",
      sourceUrl: `${TYMM}/ilkokul-matematik-dersi/unite/275`,
      topics: [
        {
          id: "3-mat-cisimler",
          title: "Geometrik Cisimler",
          outcomes: [o("MAT.3.3.1", "Geometrik cisimlerin köşe, yüz ve ayrıt özelliklerini yorumlayabilme")],
        },
        {
          id: "3-mat-sekiller",
          title: "Geometrik Şekiller",
          outcomes: [
            o("MAT.3.3.2", "Geometrik şekilleri kenar sayılarına göre sınıflandırabilme"),
            o("MAT.3.3.3", "Matematiksel araç ve teknolojilerle geometrik şekil ve cisim çizebilme"),
          ],
        },
        {
          id: "3-mat-cevre-sivi",
          title: "Çevre Uzunluğu ve Sıvı Ölçme",
          outcomes: [
            o("MAT.3.3.4", "Standart olmayan ve standart ölçme araçlarıyla çevre uzunluğunu tahmin edebilme"),
            o("MAT.3.3.5", "Standart sıvı ölçü birimleriyle sıvı miktarını tahmin edebilme"),
          ],
        },
      ],
    },
    {
      id: "3-mat-t5",
      name: "Nesnelerin Geometrisi (2)",
      sourceUrl: `${TYMM}/ilkokul-matematik-dersi/unite/284`,
      topics: [
        {
          id: "3-mat-simetri",
          title: "Simetri",
          outcomes: [
            o("MAT.3.3.6", "Birden fazla simetri doğrusu olan şekilleri çözümleyebilme"),
            o("MAT.3.3.7", "Bir parçası verilen simetrik şekli simetri doğrusuna göre yapılandırabilme"),
            o("MAT.3.3.8", "Yönergeyle simetrik şekil oluşturmaya ilişkin kodlama stratejileri kullanarak yargıda bulunabilme"),
          ],
        },
      ],
    },
    {
      id: "3-mat-t6",
      name: "Veriye Dayalı Araştırma",
      sourceUrl: `${TYMM}/ilkokul-matematik-dersi/unite/288`,
      topics: [
        {
          id: "3-mat-veri",
          title: "Veri Toplama ve Grafikler",
          outcomes: [
            o(
              "MAT.3.4.1",
              "Kategorik ve sayma ile elde edilen nicel verilerle tek veri grubu üzerinde çalışabilme ve veriye dayalı karar verebilme",
            ),
          ],
        },
      ],
    },
  ],
  "3-fen": [
    {
      id: "3-fen-u1",
      name: "Bilimsel Keşif Yolculuğu",
      sourceUrl: `${TYMM}/fen-bilimleri-dersi/unite/327`,
      topics: [
        {
          id: "3-fen-bilimsel-bilgi",
          title: "Bilimsel Bilgi ve Bilim İnsanları",
          outcomes: [
            o("FB.3.1.1", "Bilimsel bilgiye ulaşma yollarını sorgulayabilme"),
            o("FB.3.1.2", "Bilim insanlarının özelliklerine ilişkin genelleme yapabilme"),
          ],
        },
      ],
    },
    {
      id: "3-fen-u2",
      name: "Canlılar Dünyasına Yolculuk",
      sourceUrl: `${TYMM}/fen-bilimleri-dersi/unite/331`,
      topics: [
        {
          id: "3-fen-canli-siniflandirma",
          title: "Canlıların Sınıflandırılması",
          outcomes: [
            o("FB.3.2.1", "Canlıları mikroskopla görülebilen canlılar, mantarlar, bitkiler ve hayvanlar olarak sınıflandırabilme"),
          ],
        },
        {
          id: "3-fen-algilama-yasam-dongusu",
          title: "Canlılar Çevrelerini Nasıl Algılar? Yaşam Döngüleri",
          outcomes: [
            o("FB.3.2.2", "Canlıların çevrelerini farklı yollarla algılamalarına ilişkin bilimsel çıkarım yapabilme"),
            o("FB.3.2.3", "Canlıların yaşam döngülerini açıklamada tümevarımsal akıl yürütebilme"),
          ],
        },
      ],
    },
    {
      id: "3-fen-u3",
      name: "Yer Bilimciler İş Başında",
      sourceUrl: `${TYMM}/fen-bilimleri-dersi/unite/454`,
      topics: [
        {
          id: "3-fen-kayaclar-fosiller",
          title: "Kayaçlar, Madenler ve Fosiller",
          outcomes: [
            o("FB.3.3.1", "Kayaçlar, madenler ve minerallerle ilgili tümdengelimsel akıl yürütebilme"),
            o("FB.3.3.2", "Fosil oluşumuyla ilgili sentez yapabilme"),
          ],
        },
      ],
    },
    {
      id: "3-fen-u4",
      name: "Maddeyi Tanıyalım, Karıştırıp Ayıralım",
      sourceUrl: `${TYMM}/fen-bilimleri-dersi/unite/334`,
      topics: [
        {
          id: "3-fen-maddenin-halleri",
          title: "Maddenin Hâlleri",
          summary: "Katı, sıvı ve gaz hâlindeki maddeleri tanıma ve özelliklerine göre sınıflandırma.",
          outcomes: [o("FB.3.4.1", "Çevresindeki maddeleri hâllerine göre sınıflandırabilme")],
        },
        {
          id: "3-fen-karisimlar",
          title: "Karışımlar ve Atıkların Ayrıştırılması",
          outcomes: [
            o("FB.3.4.2", "Günlük yaşamda karşılaşılan karışımların ayrılmasında uygun yöntemlerle deney yapabilme"),
            o("FB.3.4.3", "Atıkların ayrıştırılmasına ilişkin problem çözebilme"),
          ],
        },
      ],
    },
    {
      id: "3-fen-u5",
      name: "Hareketi Keşfediyorum",
      sourceUrl: `${TYMM}/fen-bilimleri-dersi/unite/336`,
      topics: [
        {
          id: "3-fen-hareket-kuvvet",
          title: "Hareket ve Kuvvet",
          outcomes: [
            o("FB.3.5.1", "Varlıkların hareket durumlarını gözleme dayalı tahmin edebilme"),
            o("FB.3.5.2", "Kuvvetin varlıklar üzerindeki etkilerini bilimsel gözleme dayalı tahmin edebilme"),
          ],
        },
      ],
    },
    {
      id: "3-fen-u6",
      name: "Yaşamımızı Kolaylaştıran Elektrik",
      sourceUrl: `${TYMM}/fen-bilimleri-dersi/unite/339`,
      topics: [
        {
          id: "3-fen-elektrik",
          title: "Elektrikli Araçlar ve Güvenli Kullanım",
          outcomes: [
            o("FB.3.6.1", "Bazı araç gerecin elektrikli olduğuna ilişkin bilimsel çıkarım yapabilme"),
            o("FB.3.6.2", "Elektrikli araç gerecin güvenli kullanımıyla ilgili eleştirel düşünebilme"),
            o("FB.3.6.3", "Elektriği tasarruflu kullanma konusunda bilimsel veriye dayalı tahmin edebilme"),
          ],
        },
      ],
    },
    {
      id: "3-fen-u7",
      name: "Toprağı Tanıyorum, Tarımı Keşfediyorum",
      sourceUrl: `${TYMM}/fen-bilimleri-dersi/unite/342`,
      topics: [
        {
          id: "3-fen-toprak-tarim",
          title: "Toprak ve Bitki Yetiştirme",
          outcomes: [
            o("FB.3.7.1", "Toprağın oluşumuna ve yapısına ilişkin bilimsel gözlem yapabilme"),
            o("FB.3.7.2", "Bir bitkinin yetişmesi için gerekenlere ilişkin genelleme yapabilme"),
          ],
        },
      ],
    },
    {
      id: "3-fen-u8",
      name: "Canlıların Yaşam Alanlarına Yolculuk",
      sourceUrl: `${TYMM}/fen-bilimleri-dersi/unite/344`,
      topics: [
        {
          id: "3-fen-yasam-alanlari",
          title: "Yaşam Alanları ve Canlı Çeşitliliği",
          outcomes: [
            o("FB.3.8.1", "Canlıların yaşam alanlarının özelliklerini belirlemeye yönelik kanıt kullanabilme"),
            o("FB.3.8.2", "Yaşam alanındaki canlı çeşitliliğini operasyonel olarak tanımlayabilme"),
            o("FB.3.8.3", "Yaşam alanlarının korunması için yapılacakları sorgulayabilme"),
          ],
        },
      ],
    },
  ],
  "3-hayat": [
    {
      id: "3-hb-a1",
      name: "Ben ve Okulum",
      sourceUrl: `${TYMM}/hayat-bilgisi-dersi/unite/310`,
      topics: [
        {
          id: "3-hb-ben-ve-okulum",
          title: "Güçlü Yanlarım, Okulda Hak ve Sorumluluklarım",
          outcomes: [
            o("HB.3.1.1", "Güçlü ve gelişime açık alanlarına karar verebilme"),
            o("HB.3.1.2", "Okuldaki hak ve sorumluluklarına uygun davranabilme"),
            o("HB.3.1.3", "Çocuk haklarını tanıtmak için fikirlerini eyleme dönüştürebilme"),
          ],
        },
      ],
    },
    {
      id: "3-hb-a2",
      name: "Sağlığım ve Güvenliğim",
      sourceUrl: `${TYMM}/hayat-bilgisi-dersi/unite/311`,
      topics: [
        {
          id: "3-hb-saglik-guvenlik",
          title: "Sağlığımı ve Güvenliğimi Koruyorum",
          outcomes: [
            o("HB.3.2.1", "Sağlığını korumaya yönelik davranışlarını düzenleyebilme"),
            o("HB.3.2.2", "Güvenliğini tehdit eden durumda yapılması gerekenleri sorgulayabilme"),
          ],
        },
        {
          id: "3-hb-trafik",
          title: "Trafik Kuralları ve Güvenliğim",
          summary: "Yaya ve yolcu olarak uymamız gereken trafik kuralları, trafik ışıkları ve işaretleri.",
          outcomes: [
            o("HB.3.2.2", "Güvenliğini tehdit eden durumda yapılması gerekenleri sorgulayabilme"),
            o("HB.3.2.3", "Trafik kurallarına uymanın önemine ilişkin özgün ürünler sentezleyebilme"),
          ],
        },
      ],
    },
    {
      id: "3-hb-a3",
      name: "Ailem ve Toplum",
      sourceUrl: `${TYMM}/hayat-bilgisi-dersi/unite/313`,
      topics: [
        {
          id: "3-hb-aile-toplum",
          title: "Aile, Toplum ve Meslekler",
          outcomes: [
            o("HB.3.3.1", "Aile ve toplum arasındaki ilişkiyi çözümleyebilme"),
            o("HB.3.3.2", "Yardıma ihtiyacı olan bireylerin yaşamını kolaylaştırmak için fikirlerini eyleme dönüştürebilme"),
            o("HB.3.3.3", "Mesleklerin toplumsal yaşamdaki önemini yorumlayabilme"),
          ],
        },
      ],
    },
    {
      id: "3-hb-a4",
      name: "Yaşadığım Yer ve Ülkem",
      sourceUrl: `${TYMM}/hayat-bilgisi-dersi/unite/320`,
      topics: [
        {
          id: "3-hb-ulkem",
          title: "Tarihî ve Doğal Güzellikler, Yönetim Şeklimiz",
          outcomes: [
            o("HB.3.4.1", "Tarihî mekân ve doğal güzelliklerin korunmasının önemini fark edebilme"),
            o("HB.3.4.2", "Ülkemizin yönetim şekliyle ilgili kaynaklardan bilgi toplayabilme"),
          ],
        },
        {
          id: "3-hb-ataturk",
          title: "Atatürk ve Millî Birlik",
          outcomes: [
            o("HB.3.4.3", "Mustafa Kemal Atatürk'ün kişilik özelliklerini çözümleyebilme"),
            o("HB.3.4.4", "Millî birlik ve beraberliğin ülkemize katkılarını açıklayabilme"),
          ],
        },
      ],
    },
    {
      id: "3-hb-a5",
      name: "Doğa ve Çevre",
      sourceUrl: `${TYMM}/hayat-bilgisi-dersi/unite/324`,
      topics: [
        {
          id: "3-hb-doga-kroki",
          title: "Doğadaki Varlıklar ve Kroki",
          outcomes: [
            o("HB.3.5.1", "Doğadaki varlıkların insan yaşamı için önemini yorumlayabilme"),
            o("HB.3.5.2", "Krokiyi kullanarak bulunduğu yerin konumunu algılayabilme"),
          ],
        },
        {
          id: "3-hb-afet-surdurulebilirlik",
          title: "Afetler ve Sürdürülebilir Çevre",
          outcomes: [
            o("HB.3.5.3", "Afetlere yönelik yapılması gerekenleri sınıflandırabilme"),
            o("HB.3.5.4", "Çevresel sürdürülebilirliğe yönelik kaynaklardan bilgi toplayabilme"),
          ],
        },
      ],
    },
    {
      id: "3-hb-a6",
      name: "Bilim, Teknoloji ve Sanat",
      sourceUrl: `${TYMM}/hayat-bilgisi-dersi/unite/328`,
      topics: [
        {
          id: "3-hb-bilim-teknoloji-sanat",
          title: "Bilim, Teknoloji ve Sanat Hayatımızda",
          outcomes: [
            o("HB.3.6.1", "Bilimsel gelişmelerin günlük yaşama etkisini yorumlayabilme"),
            o("HB.3.6.2", "Teknolojik gelişmelerin günlük yaşama etkisini çözümleyebilme"),
            o("HB.3.6.3", "Sanatçıların sanata katkılarına yönelik kaynaklardan bilgi toplayabilme"),
          ],
        },
      ],
    },
  ],
  "3-turkce": [
    ["Değerlerimizle Yaşıyoruz", 354],
    ["Atatürk ve Kahramanlarımız", 360],
    ["Doğayı Tanıyoruz", 381],
    ["Bilgi Hazinemiz", 387],
    ["Yeteneklerimizi Kullanıyoruz", 391],
    ["Bilim Yolculuğu", 395],
    ["Millî Kültürümüz", 396],
    ["Hak ve Sorumluluklarımız", 393],
  ].map(([name, id], i) => ({
    id: `3-tr-t${i + 1}`,
    name: name as string,
    sourceUrl: `${TYMM}/ilkokul-turkce-dersi/unite/${id}`,
    topics: [
      {
        id: `3-tr-t${i + 1}-okuma`,
        title: `${name}: Okuma, Anlama ve Söz Varlığı`,
        outcomes: [u("TDE.3", "Tema metinlerinde okuma, anlama, söz varlığı ve yazma becerileri (kodlar doğrulanacak)")],
      },
    ],
  })),
  "3-ingilizce": [
    "Greeting",
    "My Family",
    "People I Love",
    "Feelings",
    "Toys and Games",
    "My House",
    "In My City",
    "Transportation",
    "Weather",
    "Nature",
  ].map((name, i) => ({
    id: `3-en-u${i + 1}`,
    name,
    topics: [
      {
        id: `3-en-u${i + 1}`,
        title: `Unit ${i + 1}: ${name}`,
        outcomes: [u(`E3.${i + 1}`, `${name} ünitesi kelime ve kalıpları (program doğrulanacak)`)],
      },
    ],
  })),
  "4-matematik": [
    {
      id: "4-mat-dogal-sayilar",
      name: "Doğal Sayılar",
      topics: [
        {
          id: "4-mat-dogal-sayilar",
          title: "Altı Basamaklı Doğal Sayılar",
          summary: "4, 5 ve 6 basamaklı sayıları okuma-yazma, bölük ve basamaklar, yuvarlama ve sıralama.",
          outcomes: [
            u("M.4.1.1.1", "4, 5 ve 6 basamaklı doğal sayıları okur ve yazar."),
            u("M.4.1.1.2", "4, 5 ve 6 basamaklı doğal sayıların bölüklerini, basamaklarını ve basamak değerlerini belirtir."),
            u("M.4.1.1.3", "Doğal sayıları en yakın onluğa veya yüzlüğe yuvarlar."),
            u("M.4.1.1.4", "En çok altı basamaklı doğal sayıları büyük/küçük sıralar."),
          ],
        },
        {
          id: "4-mat-oruntuler",
          title: "Sayı Örüntüleri",
          outcomes: [u("M.4.1.1.5", "Belirli bir kurala göre artan veya azalan sayı örüntüleri oluşturur.")],
        },
      ],
    },
    ...(
      [
        ["4-mat-toplama", "Doğal Sayılarla Toplama İşlemi", "M.4.1.2", "Toplama işlemi, tahmin ve problemler"],
        ["4-mat-cikarma", "Doğal Sayılarla Çıkarma İşlemi", "M.4.1.3", "Çıkarma işlemi, tahmin ve problemler"],
        ["4-mat-carpma", "Doğal Sayılarla Çarpma İşlemi", "M.4.1.4", "Çarpma işlemi, zihinden çarpma ve problemler"],
        ["4-mat-bolme", "Doğal Sayılarla Bölme İşlemi", "M.4.1.5", "Bölme işlemi, kalanlı bölme ve problemler"],
        ["4-mat-kesirler", "Kesirler", "M.4.1.6", "Kesir türleri, karşılaştırma, bir çokluğun kesir kadarı"],
        ["4-mat-zaman", "Zaman Ölçme", "M.4.1.8", "Zaman ölçü birimleri arasındaki dönüşümler"],
        ["4-mat-veri", "Veri Toplama ve Değerlendirme", "M.4.1.9", "Sütun grafiği, tablo ve çetele"],
        ["4-mat-geometri", "Geometrik Cisimler ve Şekiller", "M.4.2.1", "Üçgen, kare, dikdörtgen; küp ve prizmalar"],
        ["4-mat-uzamsal", "Uzamsal İlişkiler ve Temel Kavramlar", "M.4.2.2", "Farklı yönlerden görünüm, açı ve doğru kavramları"],
        ["4-mat-uzunluk", "Uzunluk Ölçme", "M.4.3.1", "mm, cm, m, km arasındaki ilişkiler"],
        ["4-mat-cevre-alan", "Çevre ve Alan Ölçme", "M.4.3.2", "Kare ve dikdörtgenin çevresi; alan kavramı"],
        ["4-mat-tartma-sivi", "Tartma ve Sıvı Ölçme", "M.4.3.4", "kg, g, ton; L ve mL dönüşümleri"],
      ] as const
    ).map(([id, name, code, text]) => ({
      id,
      name,
      topics: [{ id, title: name, outcomes: [u(code, `${text} (kazanım metinleri doğrulanacak)`)] }],
    })),
  ],
  "4-fen": [
    ["Yer Kabuğu ve Dünya'mızın Hareketleri", "F.4.1"],
    ["Besinlerimiz", "F.4.2"],
    ["Kuvvetin Etkileri", "F.4.3"],
    ["Maddenin Özellikleri", "F.4.4"],
    ["Aydınlatma ve Ses Teknolojileri", "F.4.5"],
    ["İnsan ve Çevre", "F.4.6"],
    ["Basit Elektrik Devreleri", "F.4.7"],
  ].map(([name, code], i) => ({
    id: `4-fen-u${i + 1}`,
    name,
    topics: [{ id: `4-fen-u${i + 1}`, title: name, outcomes: [u(code, `${name} ünitesi kazanımları (doğrulanacak)`)] }],
  })),
  "4-sosyal": [
    "Birey ve Toplum",
    "Kültür ve Miras",
    "İnsanlar, Yerler ve Çevreler",
    "Bilim, Teknoloji ve Toplum",
    "Üretim, Dağıtım ve Tüketim",
    "Etkin Vatandaşlık",
    "Küresel Bağlantılar",
  ].map((name, i) => ({
    id: `4-sb-u${i + 1}`,
    name,
    topics: [
      { id: `4-sb-u${i + 1}`, title: name, outcomes: [u(`SB.4.${i + 1}`, `${name} öğrenme alanı kazanımları (doğrulanacak)`)] },
    ],
  })),
  "4-turkce": [
    "Erdemler",
    "Millî Mücadele ve Atatürk",
    "Bilim ve Teknoloji",
    "Doğa ve Evren",
    "Millî Kültürümüz",
    "Sağlık ve Spor",
    "Vatandaşlık",
    "Sanat",
  ].map((name, i) => ({
    id: `4-tr-t${i + 1}`,
    name,
    topics: [
      {
        id: `4-tr-t${i + 1}`,
        title: `${name}: Okuma, Anlama ve Dil Bilgisi`,
        outcomes: [u("T.4", "Dinleme, konuşma, okuma ve yazma kazanımları (kodlar doğrulanacak)")],
      },
    ],
  })),
  "4-ingilizce": [
    "Classroom Rules",
    "Nationality",
    "Cartoon Characters",
    "Free Time",
    "My Day",
    "Fun with Science",
    "Jobs",
    "My Clothes",
    "My Friends",
    "Food and Drinks",
  ].map((name, i) => ({
    id: `4-en-u${i + 1}`,
    name,
    topics: [
      { id: `4-en-u${i + 1}`, title: `Unit ${i + 1}: ${name}`, outcomes: [u(`E4.${i + 1}`, `${name} ünitesi kelime ve kalıpları (doğrulanacak)`)] },
    ],
  })),
  "4-trafik": [
    "Trafikte Güvenli Yaşam",
    "Yaya ve Yolcu Güvenliği",
    "Trafik İşaret ve Levhaları",
    "Taşıtlarda Güvenlik",
    "İlk Yardım",
  ].map((name, i) => ({
    id: `4-trf-u${i + 1}`,
    name,
    topics: [
      { id: `4-trf-u${i + 1}`, title: name, outcomes: [u(`TG.4.${i + 1}`, `${name} (ünite adı ve kazanımlar programdan doğrulanacak)`)] },
    ],
  })),
  "4-ihvd": ["İnsan Olmak", "Hak, Özgürlük ve Sorumluluk", "Adalet ve Eşitlik", "Birlikte Yaşamak", "Uzlaşı", "Katılım"].map(
    (name, i) => ({
      id: `4-ihvd-u${i + 1}`,
      name,
      topics: [
        { id: `4-ihvd-u${i + 1}`, title: name, outcomes: [u(`İHYD.4.${i + 1}`, `${name} ünitesi kazanımları (doğrulanacak)`)] },
      ],
    }),
  ),
};

const NOW = "2026-12-03T00:00:00.000Z";

export const units: Unit[] = [];
export const topicStubs: Topic[] = [];

for (const subject of subjects) {
  const defs = unitDefs[subject.id] ?? [];
  defs.forEach((def, ui) => {
    units.push({ id: def.id, subjectId: subject.id, name: def.name, sort: ui + 1, sourceUrl: def.sourceUrl });
    def.topics.forEach((t, ti) => {
      topicStubs.push({
        id: t.id,
        unitId: def.id,
        subjectId: subject.id,
        gradeId: subject.gradeId,
        title: t.title,
        summary: t.summary ?? "",
        sort: ti + 1,
        status: "planned",
        outcomes: t.outcomes,
        video: { scenes: [] },
        content: null,
        sources: def.sourceUrl ? [{ title: "MEB öğretim programı – ünite sayfası", url: def.sourceUrl }] : [],
        attachments: [],
        createdAt: NOW,
        updatedAt: NOW,
      });
    });
  });
}
