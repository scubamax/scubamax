// Yönetim paneli için ortak form öğeleri
export const input = "w-full rounded-xl border-2 border-slate-200 px-3 py-2 focus:border-blue-500 outline-none bg-white";
export const btn = "px-4 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700";
export const btnGhost = "px-3 py-2 rounded-xl bg-slate-100 font-bold hover:bg-slate-200";
export const btnDanger = "px-3 py-2 rounded-xl bg-rose-100 text-rose-700 font-bold hover:bg-rose-200";

export function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="font-bold text-sm">{label}</span>
      <div className="mt-1">{children}</div>
      {hint && <span className="text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

export function Panel({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl bg-white border border-slate-200 p-5 ${className}`}>
      {title && <h2 className="text-lg font-black mb-3">{title}</h2>}
      {children}
    </section>
  );
}
