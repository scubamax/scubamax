"use client";
import { useSearchParams } from "next/navigation";

export function Flash() {
  const sp = useSearchParams();
  const ok = sp.get("ok");
  const err = sp.get("hata");
  if (!ok && !err) return null;
  return (
    <p role="status" className={`mb-4 rounded-2xl p-4 font-bold border-2 ${err ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-green-50 border-green-200 text-green-800"}`}>
      {err ? "⚠️ " + err : "✅ " + ok}
    </p>
  );
}
