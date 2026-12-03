import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import { getStore } from "@/lib/store";
import { setupAdmin } from "@/app/yonetim/actions";
import { Flash } from "@/components/Flash";
import { Field, btn, input } from "@/components/admin-ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "İlk Kurulum", robots: { index: false } };

export default async function SetupPage() {
  const users = await getStore().listUsers();
  if (users.some((u) => u.role === "admin")) redirect("/giris");
  const needsToken = process.env.NODE_ENV === "production";
  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <Suspense><Flash /></Suspense>
      <div className="rounded-3xl bg-white border-2 border-slate-200 p-8">
        <h1 className="text-3xl font-black">🚀 İlk Kurulum</h1>
        <p className="text-slate-600 mt-2">Henüz yönetici hesabı yok. İlk yönetici hesabını oluşturun. Bu sayfa, bir yönetici oluşturulduktan sonra kapanır.</p>
        <form action={setupAdmin} className="space-y-4 mt-6">
          {needsToken && (
            <Field label="Kurulum anahtarı" hint="Sunucudaki SETUP_TOKEN ortam değişkeninin değeri">
              <input name="token" type="password" required className={input} />
            </Field>
          )}
          <Field label="Ad Soyad"><input name="displayName" className={input} /></Field>
          <Field label="Kullanıcı adı"><input name="username" required minLength={3} className={input} autoComplete="username" /></Field>
          <Field label="Şifre (en az 8 karakter)"><input name="password" type="password" required minLength={8} className={input} autoComplete="new-password" /></Field>
          <button className={btn + " w-full py-3"}>Yönetici hesabını oluştur</button>
        </form>
      </div>
    </div>
  );
}
