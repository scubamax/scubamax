import { getStore } from "@/lib/store";
import { currentUser, sign } from "@/lib/auth";
import { pickQuestions, resolveExam, toPublicQuestion } from "@/lib/exam";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await getStore().getCatalog();
  const exam = resolveExam(c, decodeURIComponent(id));
  if (!exam) return Response.json({ error: "Sınav bulunamadı." }, { status: 404 });
  const qs = pickQuestions(c, exam);
  if (!qs.length) return Response.json({ error: "Bu sınav için henüz yeterli soru yok." }, { status: 409 });
  const user = await currentUser();
  const startedAt = new Date().toISOString();
  // Soru listesi imzalı jeton içinde tutulur; cevap anahtarı tarayıcıya gönderilmez.
  const token = sign({ examId: exam.id, qids: qs.map((q) => q.id), startedAt, uid: user?.id ?? null });
  const subjects = Object.fromEntries(c.subjects.map((s) => [s.id, { name: s.name, icon: s.icon }]));
  return Response.json({
    exam: { id: exam.id, title: exam.title, type: exam.type, durationMin: exam.durationMin, gradeId: exam.gradeId },
    questions: qs.map(toPublicQuestion),
    subjects,
    token,
    startedAt,
  });
}
