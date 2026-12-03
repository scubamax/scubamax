"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProgressData, TopicProgress } from "@/lib/types";

const KEY = "bb_progress_v1";

export function emptyProgress(): ProgressData {
  return { topics: {}, dailyGoal: 3, daily: {}, attempts: [] };
}

export function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function readLocal(): ProgressData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...emptyProgress(), ...(JSON.parse(raw) as ProgressData) };
  } catch {
    /* gizli sekme vb. */
  }
  return emptyProgress();
}

function writeLocal(p: ProgressData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* yok say */
  }
}

/** Sunucudaki (giriş yapılmışsa) ve tarayıcıdaki ilerlemeyi birleştirir */
export function mergeProgress(a: ProgressData, b: ProgressData): ProgressData {
  const topics: Record<string, TopicProgress> = { ...a.topics };
  for (const [id, t] of Object.entries(b.topics)) {
    const cur = topics[id];
    if (!cur) topics[id] = t;
    else
      topics[id] = {
        sections: [...new Set([...cur.sections, ...t.sections])],
        activities: [...new Set([...cur.activities, ...t.activities])],
        video: cur.video || t.video,
        completed: cur.completed || t.completed,
        lastVisit: cur.lastVisit > t.lastVisit ? cur.lastVisit : t.lastVisit,
      };
  }
  const daily: Record<string, number> = { ...a.daily };
  for (const [d, n] of Object.entries(b.daily)) daily[d] = Math.max(daily[d] ?? 0, n);
  const seen = new Set(a.attempts.map((x) => x.id));
  const attempts = [...a.attempts, ...b.attempts.filter((x) => !seen.has(x.id))].sort((x, y) => y.date.localeCompare(x.date)).slice(0, 200);
  const lastTopic = [a, b]
    .map((p) => (p.lastTopicId ? { id: p.lastTopicId, at: p.topics[p.lastTopicId]?.lastVisit ?? "" } : null))
    .filter(Boolean)
    .sort((x, y) => y!.at.localeCompare(x!.at))[0];
  return {
    gradeId: a.gradeId ?? b.gradeId,
    topics,
    daily,
    attempts,
    dailyGoal: a.dailyGoal || b.dailyGoal || 3,
    lastTopicId: lastTopic?.id,
  };
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressData>(emptyProgress);
  const [loggedIn, setLoggedIn] = useState(false);
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loggedRef = useRef(false);

  useEffect(() => {
    const local = readLocal();
    // Tarayıcı deposundan ilk yükleme (SSR ile uyumsuzluk olmaması için effect içinde)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(local);
    setReady(true);
    fetch("/api/progress")
      .then((r) => (r.ok ? r.json() : null))
      .then((res: { loggedIn: boolean; data: ProgressData | null; gradeId?: number } | null) => {
        if (!res?.loggedIn) return;
        loggedRef.current = true;
        setLoggedIn(true);
        // Bu sırada yapılmış yerel değişiklikleri de kaybetmemek için güncel durumla birleştir ve sunucuya yaz
        setProgress((cur) => {
          const merged = mergeProgress(cur, res.data ?? emptyProgress());
          if (res.gradeId && !merged.gradeId) merged.gradeId = res.gradeId;
          writeLocal(merged);
          fetch("/api/progress", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(merged) }).catch(() => undefined);
          return merged;
        });
      })
      .catch(() => undefined);
  }, []);

  const update = useCallback((fn: (p: ProgressData) => ProgressData) => {
    setProgress((prev) => {
      const next = fn(structuredClone(prev));
      writeLocal(next);
      if (loggedRef.current) {
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => {
          fetch("/api/progress", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(next) }).catch(() => undefined);
        }, 800);
      }
      return next;
    });
  }, []);

  return { progress, update, loggedIn, ready };
}

export function touchTopic(p: ProgressData, topicId: string, patch: Partial<Omit<TopicProgress, "sections" | "activities">> & { section?: string; activity?: string }) {
  const t: TopicProgress = p.topics[topicId] ?? { sections: [], activities: [], video: false, completed: false, lastVisit: "" };
  if (patch.section && !t.sections.includes(patch.section)) t.sections.push(patch.section);
  if (patch.activity && !t.activities.includes(patch.activity)) {
    t.activities.push(patch.activity);
    p.daily[today()] = (p.daily[today()] ?? 0) + 1;
  }
  if (patch.video) t.video = true;
  if (patch.completed) t.completed = true;
  t.lastVisit = new Date().toISOString();
  p.topics[topicId] = t;
  p.lastTopicId = topicId;
  return p;
}
