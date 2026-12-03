import { getStore } from "@/lib/store";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const store = getStore();
  const c = await store.getCatalog();
  if (!c.topics.some((t) => t.id === id)) return Response.json({ ok: false }, { status: 404 });
  await store.incrementView(id).catch(() => undefined);
  return Response.json({ ok: true });
}
