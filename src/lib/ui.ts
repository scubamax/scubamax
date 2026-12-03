// Renk anahtarlarını Tailwind sınıflarına çevirir (sınıflar tam yazılmalı ki Tailwind tarayabilsin)
export const COLORS: Record<string, { bg: string; soft: string; text: string; border: string; ring: string; grad: string }> = {
  blue: { bg: "bg-blue-600", soft: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", ring: "ring-blue-300", grad: "from-blue-500 to-sky-400" },
  orange: { bg: "bg-orange-500", soft: "bg-orange-50", text: "text-orange-700", border: "border-orange-200", ring: "ring-orange-300", grad: "from-orange-500 to-amber-400" },
  green: { bg: "bg-green-600", soft: "bg-green-50", text: "text-green-700", border: "border-green-200", ring: "ring-green-300", grad: "from-green-500 to-emerald-400" },
  yellow: { bg: "bg-yellow-400", soft: "bg-yellow-50", text: "text-yellow-800", border: "border-yellow-200", ring: "ring-yellow-300", grad: "from-yellow-400 to-amber-300" },
  purple: { bg: "bg-violet-600", soft: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", ring: "ring-violet-300", grad: "from-violet-600 to-fuchsia-400" },
  red: { bg: "bg-rose-500", soft: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", ring: "ring-rose-300", grad: "from-rose-500 to-pink-400" },
  teal: { bg: "bg-teal-600", soft: "bg-teal-50", text: "text-teal-700", border: "border-teal-200", ring: "ring-teal-300", grad: "from-teal-500 to-cyan-400" },
  pink: { bg: "bg-pink-500", soft: "bg-pink-50", text: "text-pink-700", border: "border-pink-200", ring: "ring-pink-300", grad: "from-pink-500 to-rose-300" },
};

export function color(key: string) {
  return COLORS[key] ?? COLORS.blue;
}

export const DIFFICULTY_LABEL = { kolay: "Kolay", orta: "Orta", zor: "Zor", "yeni-nesil": "Yeni Nesil" } as const;
export const DIFFICULTY_CLASS = {
  kolay: "bg-green-100 text-green-800",
  orta: "bg-yellow-100 text-yellow-800",
  zor: "bg-orange-100 text-orange-800",
  "yeni-nesil": "bg-violet-100 text-violet-800",
} as const;

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}
