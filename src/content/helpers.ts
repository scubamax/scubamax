import type { Difficulty, Question, QuestionPool, Topic, TopicContent, VideoInfo, Source } from "@/lib/types";

export interface FullTopic {
  id: string;
  summary: string;
  video: VideoInfo;
  content: TopicContent;
  sources: Source[];
  questions: Question[];
}

type QDef = {
  pool: QuestionPool;
  d: Difficulty;
  o: string; // kazanım kodu
  q: string;
  a: string[]; // şıklar
  c: number; // doğru şık
  e: string; // açıklama
};

export function questions(topicId: string, gradeId: number, subjectId: string, defs: QDef[]): Question[] {
  return defs.map((d, i) => ({
    id: `${topicId}-q${String(i + 1).padStart(2, "0")}`,
    topicId,
    gradeId,
    subjectId,
    stem: d.q,
    options: d.a,
    answer: d.c,
    explanation: d.e,
    outcomeCode: d.o,
    difficulty: d.d,
    pool: d.pool,
  }));
}

export function applyFull(stub: Topic, full: FullTopic): Topic {
  return {
    ...stub,
    summary: full.summary || stub.summary,
    status: "published",
    video: full.video,
    content: full.content,
    sources: [...stub.sources, ...full.sources],
  };
}
