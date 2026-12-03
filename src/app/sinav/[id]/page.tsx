import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCatalog } from "@/lib/data";
import { candidateQuestions, EXAM_TYPE_LABELS, resolveExam } from "@/lib/exam";
import { ExamRunner } from "@/components/ExamRunner";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const exam = resolveExam(await getCatalog(), decodeURIComponent(id));
  return { title: exam?.title ?? "Sınav", robots: { index: false } };
}

export default async function ExamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await getCatalog();
  const exam = resolveExam(c, decodeURIComponent(id));
  if (!exam) notFound();
  const available = Math.min(exam.mode === "manual" ? exam.questionIds.length : exam.rules.count, candidateQuestions(c, exam).length);
  return (
    <ExamRunner
      examId={exam.id}
      title={exam.title}
      description={exam.description}
      durationMin={exam.durationMin}
      available={available}
      typeLabel={EXAM_TYPE_LABELS[exam.type]}
    />
  );
}
