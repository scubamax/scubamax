import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCatalog } from "@/lib/data";
import { TopicView } from "@/components/TopicView";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const c = await getCatalog();
  const t = c.topics.find((x) => x.id === id);
  if (!t) return { title: "Konu bulunamadı" };
  return { title: `${t.gradeId}. Sınıf ${t.title}`, description: t.summary };
}

export default async function TopicPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ sekme?: string }> }) {
  const [{ id }, { sekme }] = await Promise.all([params, searchParams]);
  const c = await getCatalog();
  const topic = c.topics.find((t) => t.id === id);
  // Yayımlanmamış veya içeriği olmayan konular boş sayfa olarak gösterilmez
  if (!topic || topic.status !== "published" || !topic.content) notFound();
  const subject = c.subjects.find((s) => s.id === topic.subjectId)!;
  const unit = c.units.find((u) => u.id === topic.unitId);
  const qs = c.questions.filter((q) => q.topicId === topic.id);
  return (
    <TopicView
      topic={topic}
      subject={subject}
      unitName={unit?.name ?? ""}
      counts={{ tarama: qs.filter((q) => q.pool === "tarama").length, degerlendirme: qs.filter((q) => q.pool === "degerlendirme").length }}
      initialTab={sekme}
    />
  );
}
