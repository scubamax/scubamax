import "server-only";
import { cache } from "react";
import { getStore } from "@/lib/store";
import type { Catalog } from "@/lib/types";

/** İstek başına tek sefer okunan katalog */
export const getCatalog = cache(async (): Promise<Catalog> => getStore().getCatalog());

export function sortBy<T extends { sort: number }>(list: T[]): T[] {
  return [...list].sort((a, b) => a.sort - b.sort);
}

export function gradeView(c: Catalog, gradeId: number) {
  const grade = c.grades.find((g) => g.id === gradeId);
  if (!grade) return null;
  const subjects = sortBy(c.subjects.filter((s) => s.gradeId === gradeId)).map((s) => {
    const topics = c.topics.filter((t) => t.subjectId === s.id);
    return { ...s, topicCount: topics.length, publishedCount: topics.filter((t) => t.status === "published").length };
  });
  return { grade, subjects };
}

export function subjectView(c: Catalog, subjectId: string) {
  const subject = c.subjects.find((s) => s.id === subjectId);
  if (!subject) return null;
  const units = sortBy(c.units.filter((u) => u.subjectId === subjectId)).map((u) => ({
    ...u,
    topics: sortBy(c.topics.filter((t) => t.unitId === u.id && t.status !== "draft")),
  }));
  return { subject, units };
}

export function questionCounts(c: Catalog) {
  const m = new Map<string, number>();
  for (const q of c.questions) m.set(q.topicId, (m.get(q.topicId) ?? 0) + 1);
  return m;
}
