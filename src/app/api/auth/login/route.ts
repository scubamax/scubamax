import { getStore } from "@/lib/store";
import { createSession, verifyPassword } from "@/lib/auth";

// Basit kaba kuvvet koruması (sunucu örneği başına)
const attempts = new Map<string, { n: number; until: number }>();

export async function POST(req: Request) {
  const form = await req.formData();
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const next = String(form.get("next") ?? "");
  const key = username.toLowerCase();
  const rec = attempts.get(key);
  const back = (msg: string) => Response.redirect(new URL(`/giris?hata=${encodeURIComponent(msg)}`, req.url), 303);
  if (rec && rec.until > Date.now()) return back("Çok fazla hatalı deneme. Lütfen 5 dakika sonra tekrar deneyin.");
  const user = username ? await getStore().getUserByUsername(username) : null;
  if (!user || !verifyPassword(password, user.passwordHash)) {
    const n = (rec?.n ?? 0) + 1;
    attempts.set(key, { n, until: n >= 5 ? Date.now() + 5 * 60_000 : 0 });
    return back("Kullanıcı adı veya şifre hatalı.");
  }
  attempts.delete(key);
  await createSession(user);
  const dest = next.startsWith("/") && !next.startsWith("//") ? next : user.role === "student" ? "/panel" : "/yonetim";
  return Response.redirect(new URL(dest, req.url), 303);
}
