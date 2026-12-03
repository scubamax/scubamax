import { getStore } from "@/lib/store";
import { currentUser, newId, verify } from "@/lib/auth";
import { gradeAnswers, resolveExam } from "@/lib/exam";
import type { Attempt } from "@/lib/types";

interface Token {
  examId: string;
  qids: string[];
  startedAt: string;
  uid: string | null;
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { token?: string; answers?: Record<string, number | null>; guestName?: string } | null;
  const tok = verify<Token>(body?.token);
  if (!tok || !body?.answers) return Response.json({ error: "Geçersiz sınav oturumu." }, { status: 400 });
  const store = getStore();
  const c = await store.getCatalog();
  const exam = resolveExam(c, tok.examId);
  if (!exam) return Response.json({ error: "Sınav bulunamadı." }, { status: 404 });

  const answers: Record<string, number | null> = {};
  for (const qid of tok.qids) {
    const v = body.answers[qid];
    answers[qid] = typeof v === "number" && v >= 0 && v < 10 ? v : null;
  }
  const { questions, result } = gradeAnswers(c, tok.qids, answers);
  const user = await currentUser();
  const finishedAt = new Date();
  const attempt: Attempt = {
    id: newId("att_"),
    examId: exam.id,
    examTitle: exam.title,
    examType: exam.type,
    userId: user?.id ?? null,
    guestName: user ? null : (body.guestName ?? "").slice(0, 40) || null,
    gradeId: exam.gradeId,
    startedAt: tok.startedAt,
    finishedAt: finishedAt.toISOString(),
    durationSec: Math.round((finishedAt.getTime() - new Date(tok.startedAt).getTime()) / 1000),
    answers,
    questions,
    result,
  };
  await store.addAttempt(attempt);

  const byId = new Map(c.questions.map((q) => [q.id, q]));
  const review = tok.qids.map((qid) => {
    const q = byId.get(qid)!;
    return {
      id: q.id,
      stem: q.stem,
      options: q.options,
      answer: q.answer,
      given: answers[qid],
      explanation: q.explanation,
      outcomeCode: q.outcomeCode,
      difficulty: q.difficulty,
      topicId: q.topicId,
      subjectId: q.subjectId,
    };
  });
  return Response.json({ attempt: { id: attempt.id, examId: exam.id, examTitle: exam.title, examType: exam.type, durationSec: attempt.durationSec, result }, review });
}
