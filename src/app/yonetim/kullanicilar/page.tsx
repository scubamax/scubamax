import { getStore } from "@/lib/store";
import { requireRole } from "@/lib/auth";
import { deleteUser, resetPassword, saveUser } from "../actions";
import { Field, Panel, btn, btnDanger, btnGhost, input } from "@/components/admin-ui";

const ROLE = { admin: "Yönetici", teacher: "Öğretmen", student: "Öğrenci" } as const;

export default async function UsersAdmin() {
  const me = await requireRole("admin", "teacher");
  const store = getStore();
  const [users, c] = await Promise.all([store.listUsers(), store.getCatalog()]);
  const visible = me?.role === "admin" ? users : users.filter((u) => u.role === "student");
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">👥 Kullanıcılar</h1>
      <Panel title="Hesap oluştur">
        <form action={saveUser} className="grid md:grid-cols-3 gap-3 items-end">
          <Field label="Rol">
            <select name="role" className={input}>
              <option value="student">Öğrenci</option>
              {me?.role === "admin" && <><option value="teacher">Öğretmen</option><option value="admin">Yönetici</option></>}
            </select>
          </Field>
          <Field label="Görünen ad" hint="Öğrenciler için takma ad veya yalnızca ad önerilir"><input name="displayName" className={input} /></Field>
          <Field label="Kullanıcı adı"><input name="username" required pattern="[a-zA-Z0-9._-]{3,30}" className={input} /></Field>
          <Field label="Şifre (en az 6)"><input name="password" type="password" required minLength={6} className={input} autoComplete="new-password" /></Field>
          <Field label="Sınıf (öğrenci)"><select name="gradeId" className={input}>{c.grades.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select></Field>
          <label className="flex items-start gap-2 text-sm font-bold">
            <input type="checkbox" name="parentConsent" value="1" className="w-5 h-5 mt-0.5" />
            Öğrenci hesabı için velinin bilgilendirildiğini ve onay verdiğini beyan ederim.
          </label>
          <button className={btn}>Oluştur</button>
        </form>
      </Panel>
      <div className="overflow-x-auto rounded-3xl bg-white border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left"><tr><th className="p-3">Ad</th><th className="p-3">Kullanıcı adı</th><th className="p-3">Rol</th><th className="p-3">Sınıf</th><th className="p-3">Veli onayı</th><th className="p-3">İşlemler</th></tr></thead>
          <tbody>
            {visible.map((u) => (
              <tr key={u.id} className="border-t align-top">
                <td className="p-3 font-bold">{u.displayName}</td>
                <td className="p-3">{u.username}</td>
                <td className="p-3">{ROLE[u.role]}</td>
                <td className="p-3">{u.gradeId ? `${u.gradeId}. sınıf` : "-"}</td>
                <td className="p-3">{u.role === "student" ? (u.parentConsent ? "✅" : "—") : ""}</td>
                <td className="p-3">
                  <div className="flex flex-wrap gap-2">
                    <form action={resetPassword} className="flex gap-1">
                      <input type="hidden" name="id" value={u.id} />
                      <input name="password" type="password" placeholder="Yeni şifre" minLength={6} required className={input + " w-32 py-1"} />
                      <button className={btnGhost + " text-xs"}>Şifreyi değiştir</button>
                    </form>
                    {u.id !== me?.id && (
                      <form action={deleteUser}><input type="hidden" name="id" value={u.id} /><button className={btnDanger + " text-xs"}>Sil</button></form>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
