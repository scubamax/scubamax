import type { AttemptResult, Catalog, Exam, PublicQuestion, Question, QuestionResult } from "@/lib/types";

export const EXAM_TYPE_LABELS: Record<Exam["type"], string> = {
  "konu-tarama": "Konu Tarama",
  "konu-degerlendirme": "Konu Sonu Değerlendirme",
  unite: "Ünite Değerlendirme",
  "donem-sonu": "Dönem Sonu",
  "genel-tekrar": "Genel Tekrar",
  "sinif-deneme": "Genel Deneme",
  karma: "Karma Ders",
  "yeni-nesil": "Yeni Nesil",
};

const TOPIC_PREFIX = { tarama: "konu-tarama__", degerlendirme: "konu-degerlendirme__" } as const;

export function topicExamId(topicId: string, pool: "tarama" | "degerlendirme") {
  return TOPIC_PREFIX[pool] + topicId;
}

function publishedTopicIds(c: Catalog): Set<string> {
  return new Set(c.topics.filter((t) => t.status === "published").map((t) => t.id));
}

export function resolveExam(c: Catalog, examId: string): Exam | null {
  for (const pool of ["tarama", "degerlendirme"] as const) {
    if (examId.startsWith(TOPIC_PREFIX[pool])) {
      const topic = c.topics.find((t) => t.id === examId.slice(TOPIC_PREFIX[pool].length));
      if (!topic || topic.status !== "published") return null;
      const count = c.questions.filter((q) => q.topicId === topic.id && q.pool === pool).length;
      if (!count) return null;
      return {
        id: examId,
        title: `${topic.title} – ${pool === "tarama" ? "Konu Tarama Testi" : "Konu Sonu Değerlendirme"}`,
        type: pool === "tarama" ? "konu-tarama" : "konu-degerlendirme",
        gradeId: topic.gradeId,
        description: "",
        durationMin: Math.max(10, Math.ceil(count * 1.5)),
        mode: "rules",
        rules: { topicIds: [topic.id], pools: [pool], count },
        questionIds: [],
        published: true,
        sort: 0,
      };
    }
  }
  const exam = c.exams.find((e) => e.id === examId);
  return exam && exam.published ? exam : null;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function candidateQuestions(c: Catalog, exam: Exam): Question[] {
  if (exam.mode === "manual") {
    const byId = new Map(c.questions.map((q) => [q.id, q]));
    return exam.questionIds.map((id) => byId.get(id)).filter((q): q is Question => !!q);
  }
  const pub = publishedTopicIds(c);
  const unitOf = new Map(c.topics.map((t) => [t.id, t.unitId]));
  const r = exam.rules;
  return c.questions.filter(
    (q) =>
      pub.has(q.topicId) &&
      q.gradeId === exam.gradeId &&
      (!r.subjectIds?.length || r.subjectIds.includes(q.subjectId)) &&
      (!r.topicIds?.length || r.topicIds.includes(q.topicId)) &&
      (!r.unitIds?.length || r.unitIds.includes(unitOf.get(q.topicId) ?? "")) &&
      (!r.difficulties?.length || r.difficulties.includes(q.difficulty)) &&
      (!r.pools?.length || r.pools.includes(q.pool)),
  );
}

const DIFF_ORDER = { kolay: 0, orta: 1, zor: 2, "yeni-nesil": 3 } as const;

/** Sınav için soru seçer: konu testlerinde sabit sıra; diğerlerinde ders ve konulara dengeli, kolaydan zora. */
export function pickQuestions(c: Catalog, exam: Exam): Question[] {
  const all = candidateQuestions(c, exam);
  if (exam.mode === "manual" || exam.type === "konu-tarama" || exam.type === "konu-degerlendirme") {
    return all.slice(0, exam.rules.count || all.length);
  }
  // konu bazında grupla, round-robin ile seç → kapsama dengeli olur
  const byTopic = new Map<string, Question[]>();
  for (const q of shuffle(all)) {
    const list = byTopic.get(q.topicId) ?? [];
    list.push(q);
    byTopic.set(q.topicId, list);
  }
  const groups = shuffle([...byTopic.values()]);
  const picked: Question[] = [];
  const target = Math.min(exam.rules.count, all.length);
  while (picked.length < target) {
    for (const g of groups) {
      const q = g.shift();
      if (q) picked.push(q);
      if (picked.length >= target) break;
    }
  }
  const subjectOrder = new Map(c.subjects.map((s) => [s.id, s.sort]));
  return picked.sort(
    (a, b) =>
      (subjectOrder.get(a.subjectId) ?? 0) - (subjectOrder.get(b.subjectId) ?? 0) ||
      DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty],
  );
}

export function toPublicQuestion(q: Question): PublicQuestion {
  return { id: q.id, stem: q.stem, options: q.options, subjectId: q.subjectId, topicId: q.topicId, difficulty: q.difficulty };
}

export function gradeAnswers(
  c: Catalog,
  questionIds: string[],
  answers: Record<string, number | null>,
): { questions: QuestionResult[]; result: AttemptResult } {
  const byId = new Map(c.questions.map((q) => [q.id, q]));
  const qs = questionIds.map((id) => byId.get(id)).filter((q): q is Question => !!q);
  const results: QuestionResult[] = qs.map((q) => {
    const given = typeof answers[q.id] === "number" ? (answers[q.id] as number) : null;
    return { questionId: q.id, topicId: q.topicId, subjectId: q.subjectId, given, correct: q.answer, isCorrect: given === q.answer };
  });
  const total = results.length;
  const correct = results.filter((r) => r.isCorrect).length;
  const blank = results.filter((r) => r.given === null).length;
  const wrong = total - correct - blank;
  const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

  const agg = (key: "subjectId" | "topicId") => {
    const m = new Map<string, { total: number; correct: number }>();
    for (const r of results) {
      const v = m.get(r[key]) ?? { total: 0, correct: 0 };
      v.total++;
      if (r.isCorrect) v.correct++;
      m.set(r[key], v);
    }
    return m;
  };
  const subjName = new Map(c.subjects.map((s) => [s.id, s.name]));
  const topicTitle = new Map(c.topics.map((t) => [t.id, t.title]));
  const bySubject = [...agg("subjectId")].map(([subjectId, v]) => ({
    subjectId,
    name: subjName.get(subjectId) ?? subjectId,
    ...v,
    percent: pct(v.correct, v.total),
  }));
  const byTopic = [...agg("topicId")].map(([topicId, v]) => ({
    topicId,
    title: topicTitle.get(topicId) ?? topicId,
    ...v,
    percent: pct(v.correct, v.total),
  }));
  // %70'in altında kalan konular "tekrar edilmeli"
  const weakTopics = byTopic
    .filter((t) => t.percent < 70)
    .sort((a, b) => a.percent - b.percent)
    .map(({ topicId, title, percent }) => ({ topicId, title, percent }));

  return {
    questions: results,
    result: { total, correct, wrong, blank, percent: pct(correct, total), bySubject, byTopic, weakTopics },
  };
}
