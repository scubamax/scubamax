import type { Metadata } from "next";
import { getCatalog } from "@/lib/data";
import { currentUser } from "@/lib/auth";
import { StudentPanel } from "@/components/StudentPanel";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Öğrenci Panelim", robots: { index: false } };

export default async function PanelPage() {
  const [c, user] = await Promise.all([getCatalog(), currentUser()]);
  const topics = c.topics
    .filter((t) => t.status === "published")
    .map((t) => ({ id: t.id, title: t.title, gradeId: t.gradeId, subjectId: t.subjectId }));
  const subjects = c.subjects.map((s) => ({ id: s.id, name: s.name, icon: s.icon, gradeId: s.gradeId }));
  return <StudentPanel topics={topics} subjects={subjects} userName={user?.displayName ?? null} userGrade={user?.gradeId ?? null} />;
}
