// Başlangıç içeriğinin tek noktadan derlenmesi
import type { Catalog, Exam, Question, Topic } from "@/lib/types";
import { grades, subjects, units, topicStubs } from "./catalog";
import { applyFull, type FullTopic } from "./helpers";
import { topic as t1 } from "./topics/3-mat-1000e-kadar-sayilar";
import { topic as t2 } from "./topics/3-mat-tek-cift";
import { topic as t3 } from "./topics/3-fen-maddenin-halleri";
import { topic as t4 } from "./topics/3-hb-trafik";
import { topic as t5 } from "./topics/4-mat-dogal-sayilar";

export const fullTopics: FullTopic[] = [t1, t2, t3, t4, t5];

const exams: Exam[] = [
  {
    id: "3-sinif-genel-deneme-1",
    title: "3. Sınıf Genel Deneme Sınavı – 1",
    type: "sinif-deneme",
    gradeId: 3,
    description: "Yayımlanmış tüm 3. sınıf konularından karma, zorluk dengeli deneme sınavı.",
    durationMin: 40,
    mode: "rules",
    rules: { count: 20 },
    questionIds: [],
    published: true,
    sort: 1,
  },
  {
    id: "3-karma-mat-fen-hb",
    title: "3. Sınıf Karma Ders Sınavı (Matematik – Fen – Hayat Bilgisi)",
    type: "karma",
    gradeId: 3,
    description: "Üç dersten eşit dağılımlı sorular.",
    durationMin: 30,
    mode: "rules",
    rules: { subjectIds: ["3-matematik", "3-fen", "3-hayat"], count: 15 },
    questionIds: [],
    published: true,
    sort: 2,
  },
  {
    id: "3-yeni-nesil-1",
    title: "3. Sınıf Yeni Nesil Beceri Sınavı",
    type: "yeni-nesil",
    gradeId: 3,
    description: "Günlük yaşam durumları, tablo ve akıl yürütme gerektiren beceri temelli sorular.",
    durationMin: 20,
    mode: "rules",
    rules: { difficulties: ["yeni-nesil", "zor"], count: 10 },
    questionIds: [],
    published: true,
    sort: 3,
  },
  {
    id: "3-mat-unite-1",
    title: "3. Sınıf Matematik – Sayılar ve Nicelikler (1) Ünite Değerlendirme",
    type: "unite",
    gradeId: 3,
    description: "Temanın yayımlanmış konularından ünite değerlendirme sınavı.",
    durationMin: 25,
    mode: "rules",
    rules: { unitIds: ["3-mat-t1"], count: 15 },
    questionIds: [],
    published: true,
    sort: 4,
  },
  {
    id: "3-genel-tekrar-1",
    title: "3. Sınıf Genel Tekrar Sınavı",
    type: "genel-tekrar",
    gradeId: 3,
    description: "Konu sonu değerlendirme sorularından hızlı genel tekrar.",
    durationMin: 20,
    mode: "rules",
    rules: { pools: ["degerlendirme"], count: 12 },
    questionIds: [],
    published: true,
    sort: 5,
  },
  {
    id: "4-sinif-genel-deneme-1",
    title: "4. Sınıf Genel Deneme Sınavı – 1",
    type: "sinif-deneme",
    gradeId: 4,
    description: "Yayımlanmış 4. sınıf konularından deneme sınavı. Yeni konular eklendikçe kapsamı otomatik genişler.",
    durationMin: 30,
    mode: "rules",
    rules: { count: 15 },
    questionIds: [],
    published: true,
    sort: 6,
  },
];

export function buildSeed(): Catalog {
  const byId = new Map(fullTopics.map((f) => [f.id, f]));
  const topics: Topic[] = topicStubs.map((stub) => {
    const full = byId.get(stub.id);
    return full ? applyFull(stub, full) : stub;
  });
  const questions: Question[] = fullTopics.flatMap((f) => f.questions);
  return {
    grades: structuredClone(grades),
    subjects: structuredClone(subjects),
    units: structuredClone(units),
    topics,
    questions,
    exams,
  };
}
