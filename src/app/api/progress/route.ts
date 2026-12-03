import { getStore } from "@/lib/store";
import { currentUser } from "@/lib/auth";
import type { ProgressData } from "@/lib/types";

export async function GET() {
  const user = await currentUser();
  if (!user) return Response.json({ loggedIn: false, data: null });
  const data = await getStore().getProgress(user.id);
  return Response.json({ loggedIn: true, data, gradeId: user.gradeId ?? null, name: user.displayName });
}

export async function PUT(req: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: "Giriş gerekli" }, { status: 401 });
  const raw = await req.text();
  if (raw.length > 500_000) return Response.json({ error: "Veri çok büyük" }, { status: 413 });
  const data = JSON.parse(raw) as ProgressData;
  if (typeof data !== "object" || !data || typeof data.topics !== "object") return Response.json({ error: "Geçersiz veri" }, { status: 400 });
  await getStore().saveProgress(user.id, data);
  return Response.json({ ok: true });
}
