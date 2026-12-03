"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getStore } from "@/lib/store";
import { createSession, hashPassword, newId, requireRole } from "@/lib/auth";
import type { Difficulty, Exam, ExamType, Outcome, Question, QuestionPool, Role, Source, Topic, TopicContent, TopicStatus, User, VideoInfo } from "@/lib/types";

const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const n = (f: FormData, k: string, d = 0) => {
  const v = Number(f.get(k));
  return Number.isFinite(v) ? v : d;
};

function back(path: string, msg: string, ok = false): never {
  redirect(`${path}${path.includes("?") ? "&" : "?"}${ok ? "ok" : "hata"}=${encodeURIComponent(msg)}`);
}

async function staff() {
  const u = await requireRole("admin", "teacher");
  if (!u) redirect("/giris?next=/yonetim");
  return u;
}
async function admin() {
  const u = await requireRole("admin");
  if (!u) back("/yonetim", "Bu işlem için yönetici yetkisi gerekir.");
  return u;
}

function slugify(t: string) {
  return t
    .toLocaleLowerCase("tr")
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

/* ------------------------- Kurulum ------------------------- */
export async function setupAdmin(form: FormData) {
  const store = getStore();
  const users = await store.listUsers();
  if (users.some((u) => u.role === "admin")) back("/giris", "Kurulum zaten tamamlanmış.");
  const token = process.env.SETUP_TOKEN;
  if (process.env.NODE_ENV === "production" && (!token || s(form, "token") !== token)) back("/kurulum", "Kurulum anahtarı hatalı veya SETUP_TOKEN tanımlı değil.");
  const username = s(form, "username");
  const password = s(form, "password");
  if (username.length < 3 || password.length < 8) back("/kurulum", "Kullanıcı adı en az 3, şifre en az 8 karakter olmalı.");
  const user: User = { id: newId("usr_"), role: "admin", username, displayName: s(form, "displayName") || username, passwordHash: hashPassword(password), createdAt: new Date().toISOString() };
  await store.upsertUser(user);
  await createSession(user);
  redirect("/yonetim?ok=" + encodeURIComponent("Yönetici hesabı oluşturuldu."));
}

export async function importSeed(form: FormData) {
  await admin();
  const res = await getStore().importSeed(s(form, "overwrite") === "1");
  revalidatePath("/", "layout");
  back("/yonetim", `Başlangıç içeriği aktarıldı: ${res.added} yeni, ${res.updated} güncellenen kayıt.`, true);
}

/* ------------------------- Yapı: sınıf / ders / ünite ------------------------- */
export async function saveGrade(form: FormData) {
  await admin();
  const id = n(form, "id");
  if (!id) back("/yonetim/yapi", "Sınıf numarası gerekli.");
  await getStore().upsert("grades", { id, name: s(form, "name") || `${id}. Sınıf`, description: s(form, "description"), color: s(form, "color") || "blue", sort: n(form, "sort", id) });
  revalidatePath("/", "layout");
  back("/yonetim/yapi", "Sınıf kaydedildi.", true);
}

export async function saveSubject(form: FormData) {
  await staff();
  const gradeId = n(form, "gradeId");
  const name = s(form, "name");
  if (!gradeId || !name) back("/yonetim/yapi", "Sınıf ve ders adı gerekli.");
  const id = s(form, "id") || `${gradeId}-${slugify(name)}`;
  await getStore().upsert("subjects", {
    id,
    gradeId,
    name,
    icon: s(form, "icon") || "📘",
    color: s(form, "color") || "blue",
    program: (s(form, "program") as "maarif-2024" | "meb-2018") || "maarif-2024",
    programNote: s(form, "programNote"),
    sort: n(form, "sort", 99),
  });
  revalidatePath("/", "layout");
  back("/yonetim/yapi", "Ders kaydedildi.", true);
}

export async function saveUnit(form: FormData) {
  await staff();
  const subjectId = s(form, "subjectId");
  const name = s(form, "name");
  if (!subjectId || !name) back("/yonetim/yapi", "Ders ve ünite adı gerekli.");
  const id = s(form, "id") || `${subjectId}-${slugify(name)}`;
  await getStore().upsert("units", { id, subjectId, name, sort: n(form, "sort", 99), sourceUrl: s(form, "sourceUrl") || undefined });
  revalidatePath("/", "layout");
  back("/yonetim/yapi", "Ünite kaydedildi.", true);
}

export async function deleteEntity(form: FormData) {
  await admin();
  const kind = s(form, "kind") as "grades" | "subjects" | "units" | "topics" | "questions" | "exams";
  const id = kind === "grades" ? n(form, "id") : s(form, "id");
  const store = getStore();
  const c = await store.getCatalog();
  // Alt kayıtları olan bir öğe silinmez (veri kaybını önlemek için)
  const hasChildren =
    (kind === "grades" && c.subjects.some((x) => x.gradeId === id)) ||
    (kind === "subjects" && c.units.some((x) => x.subjectId === id)) ||
    (kind === "units" && c.topics.some((x) => x.unitId === id)) ||
    (kind === "topics" && c.questions.some((x) => x.topicId === id));
  const ret = s(form, "return") || "/yonetim";
  if (hasChildren) back(ret, "Bu kaydın bağlı alt kayıtları var. Önce onları silin veya taşıyın.");
  await store.remove(kind, id);
  revalidatePath("/", "layout");
  back(ret, "Silindi.", true);
}

/* ------------------------- Konular ------------------------- */
export async function createTopic(form: FormData) {
  await staff();
  const store = getStore();
  const c = await store.getCatalog();
  const unit = c.units.find((u) => u.id === s(form, "unitId"));
  const title = s(form, "title");
  if (!unit || !title) back("/yonetim/konular", "Ünite ve konu başlığı gerekli.");
  const subject = c.subjects.find((x) => x.id === unit.subjectId)!;
  let id = `${subject.gradeId}-${slugify(title)}`;
  if (c.topics.some((t) => t.id === id)) id += "-" + Date.now().toString(36);
  const now = new Date().toISOString();
  const topic: Topic = {
    id,
    unitId: unit.id,
    subjectId: subject.id,
    gradeId: subject.gradeId,
    title,
    summary: "",
    sort: 99,
    status: "draft",
    outcomes: [],
    video: { scenes: [] },
    content: null,
    sources: [],
    attachments: [],
    createdAt: now,
    updatedAt: now,
  };
  await store.upsert("topics", topic);
  redirect(`/yonetim/konular/${id}?ok=${encodeURIComponent("Konu oluşturuldu. İçeriğini doldurup yayımlayın.")}`);
}

function parseOutcomes(text: string): Outcome[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [code, ...rest] = l.split("|");
      const verified = !code.trim().endsWith("*");
      return { code: code.trim().replace(/\*$/, ""), text: rest.join("|").trim(), verified };
    });
}
function parseSources(text: string): Source[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [title, url] = l.split("|").map((x) => x.trim());
      return url ? { title, url } : { title };
    });
}

export async function saveTopic(form: FormData) {
  await staff();
  const store = getStore();
  const c = await store.getCatalog();
  const id = s(form, "id");
  const topic = c.topics.find((t) => t.id === id);
  const path = `/yonetim/konular/${id}`;
  if (!topic) back("/yonetim/konular", "Konu bulunamadı.");

  let content: TopicContent | null = null;
  const contentRaw = s(form, "content");
  if (contentRaw) {
    try {
      content = JSON.parse(contentRaw) as TopicContent;
      if (!content.lesson || !content.slides || !content.activities) throw new Error("lesson, slides ve activities alanları zorunlu");
    } catch (e) {
      back(path, `İçerik JSON'u geçersiz: ${(e as Error).message}`);
    }
  }
  let scenes: VideoInfo["scenes"] = [];
  const scenesRaw = s(form, "scenes");
  if (scenesRaw) {
    try {
      scenes = JSON.parse(scenesRaw);
      if (!Array.isArray(scenes)) throw new Error("dizi olmalı");
    } catch (e) {
      back(path, `Video sahneleri JSON'u geçersiz: ${(e as Error).message}`);
    }
  }
  const status = s(form, "status") as TopicStatus;
  if (status === "published" && !content) back(path, "İçeriği olmayan konu yayımlanamaz. Önce konu içeriğini ekleyin.");
  const videoUrl = s(form, "videoUrl");
  if (videoUrl && !/^https:\/\//.test(videoUrl)) back(path, "Video bağlantısı https:// ile başlamalı.");
  const unit = c.units.find((u) => u.id === s(form, "unitId")) ?? c.units.find((u) => u.id === topic.unitId)!;
  const subject = c.subjects.find((x) => x.id === unit.subjectId)!;

  const updated: Topic = {
    ...topic,
    unitId: unit.id,
    subjectId: subject.id,
    gradeId: subject.gradeId,
    title: s(form, "title") || topic.title,
    summary: s(form, "summary"),
    sort: n(form, "sort", topic.sort),
    status,
    outcomes: parseOutcomes(s(form, "outcomes")),
    video: {
      url: videoUrl || undefined,
      provider: s(form, "videoProvider") || undefined,
      verifiedAt: videoUrl ? (s(form, "videoVerified") === "1" ? new Date().toISOString() : topic.video.verifiedAt) : undefined,
      scenes,
    },
    content,
    sources: parseSources(s(form, "sources")),
    updatedAt: new Date().toISOString(),
  };
  await store.upsert("topics", updated);
  revalidatePath("/", "layout");
  back(path, "Konu kaydedildi.", true);
}

export async function uploadAttachment(form: FormData) {
  await staff();
  const store = getStore();
  const id = s(form, "id");
  const path = `/yonetim/konular/${id}`;
  const file = form.get("file");
  if (!(file instanceof File) || !file.size) back(path, "Dosya seçin.");
  if (file.size > 20 * 1024 * 1024) back(path, "Dosya en fazla 20 MB olabilir.");
  const allowed = ["application/pdf", "application/vnd.openxmlformats-officedocument.presentationml.presentation", "application/vnd.ms-powerpoint", "image/png", "image/jpeg", "image/webp"];
  if (!allowed.includes(file.type)) back(path, "Yalnızca PDF, PowerPoint veya görsel (PNG/JPG/WEBP) yüklenebilir.");
  const url = await store.saveFile(file.name, Buffer.from(await file.arrayBuffer()), file.type);
  const c = await store.getCatalog();
  const topic = c.topics.find((t) => t.id === id)!;
  const kind = file.type === "application/pdf" ? "pdf" : file.type.startsWith("image/") ? "gorsel" : "sunum";
  await store.upsert("topics", { ...topic, attachments: [...topic.attachments, { id: newId("att_"), kind, title: s(form, "title") || file.name, url }], updatedAt: new Date().toISOString() });
  revalidatePath("/", "layout");
  back(path, "Dosya yüklendi.", true);
}

export async function removeAttachment(form: FormData) {
  await staff();
  const store = getStore();
  const id = s(form, "id");
  const c = await store.getCatalog();
  const topic = c.topics.find((t) => t.id === id);
  if (!topic) back("/yonetim/konular", "Konu bulunamadı.");
  await store.upsert("topics", { ...topic, attachments: topic.attachments.filter((a) => a.id !== s(form, "attachmentId")) });
  back(`/yonetim/konular/${id}`, "Ek kaldırıldı.", true);
}

/* ------------------------- Sorular ------------------------- */
export async function saveQuestion(form: FormData) {
  await staff();
  const store = getStore();
  const c = await store.getCatalog();
  const topic = c.topics.find((t) => t.id === s(form, "topicId"));
  const ret = s(form, "return") || "/yonetim/sorular";
  if (!topic) back(ret, "Konu seçin.");
  const options = [0, 1, 2, 3].map((i) => s(form, `opt${i}`)).filter(Boolean);
  const answer = n(form, "answer", -1);
  if (!s(form, "stem") || options.length < 2) back(ret, "Soru kökü ve en az iki seçenek gerekli.");
  if (answer < 0 || answer >= options.length) back(ret, "Doğru cevap, dolu bir seçenek olmalı.");
  if (!s(form, "explanation")) back(ret, "Her soruda çözüm açıklaması zorunludur.");
  const q: Question = {
    id: s(form, "id") || `${topic.id}-${Date.now().toString(36)}`,
    topicId: topic.id,
    gradeId: topic.gradeId,
    subjectId: topic.subjectId,
    stem: s(form, "stem"),
    options,
    answer,
    explanation: s(form, "explanation"),
    outcomeCode: s(form, "outcomeCode") || topic.outcomes[0]?.code || "",
    difficulty: (s(form, "difficulty") as Difficulty) || "orta",
    pool: (s(form, "pool") as QuestionPool) || "tarama",
  };
  await store.upsert("questions", q);
  revalidatePath("/", "layout");
  back(ret, "Soru kaydedildi.", true);
}

/* ------------------------- Sınavlar ------------------------- */
export async function saveExam(form: FormData) {
  await staff();
  const title = s(form, "title");
  const gradeId = n(form, "gradeId");
  if (!title || !gradeId) back("/yonetim/sinavlar", "Başlık ve sınıf gerekli.");
  const list = (k: string) => form.getAll(k).map(String).filter(Boolean);
  const exam: Exam = {
    id: s(form, "id") || `${gradeId}-${slugify(title)}`,
    title,
    type: s(form, "type") as ExamType,
    gradeId,
    description: s(form, "description"),
    durationMin: Math.max(5, n(form, "durationMin", 30)),
    mode: s(form, "mode") === "manual" ? "manual" : "rules",
    rules: {
      count: Math.max(1, n(form, "count", 20)),
      subjectIds: list("subjectIds"),
      unitIds: list("unitIds"),
      difficulties: list("difficulties") as Difficulty[],
      pools: list("pools") as QuestionPool[],
    },
    questionIds: s(form, "questionIds").split(/[\s,]+/).filter(Boolean),
    published: s(form, "published") === "1",
    sort: n(form, "sort", 50),
  };
  await getStore().upsert("exams", exam);
  revalidatePath("/", "layout");
  back(`/yonetim/sinavlar?duzenle=${exam.id}`, "Sınav kaydedildi.", true);
}

/* ------------------------- Kullanıcılar ------------------------- */
export async function saveUser(form: FormData) {
  const me = await staff();
  const role = s(form, "role") as Role;
  if (me.role !== "admin" && role !== "student") back("/yonetim/kullanicilar", "Öğretmenler yalnızca öğrenci hesabı açabilir.");
  const username = s(form, "username");
  const password = s(form, "password");
  const store = getStore();
  if (!/^[a-zA-Z0-9._-]{3,30}$/.test(username)) back("/yonetim/kullanicilar", "Kullanıcı adı 3-30 karakter olmalı; harf, rakam, nokta, tire içerebilir.");
  if (password.length < 6) back("/yonetim/kullanicilar", "Şifre en az 6 karakter olmalı.");
  if (await store.getUserByUsername(username)) back("/yonetim/kullanicilar", "Bu kullanıcı adı kullanılıyor.");
  if (role === "student" && s(form, "parentConsent") !== "1") back("/yonetim/kullanicilar", "Öğrenci hesabı için veli onayı alınmalı ve işaretlenmelidir.");
  await store.upsertUser({
    id: newId("usr_"),
    role,
    username,
    displayName: s(form, "displayName") || username,
    passwordHash: hashPassword(password),
    gradeId: role === "student" ? n(form, "gradeId") || null : null,
    parentConsent: role === "student" ? true : undefined,
    createdBy: me.id,
    createdAt: new Date().toISOString(),
  });
  back("/yonetim/kullanicilar", "Kullanıcı oluşturuldu.", true);
}

export async function resetPassword(form: FormData) {
  const me = await staff();
  const store = getStore();
  const u = await store.getUser(s(form, "id"));
  if (!u) back("/yonetim/kullanicilar", "Kullanıcı bulunamadı.");
  if (me.role !== "admin" && u.role !== "student") back("/yonetim/kullanicilar", "Yetkiniz yok.");
  const pw = s(form, "password");
  if (pw.length < 6) back("/yonetim/kullanicilar", "Şifre en az 6 karakter olmalı.");
  await store.upsertUser({ ...u, passwordHash: hashPassword(pw) });
  back("/yonetim/kullanicilar", "Şifre güncellendi.", true);
}

export async function deleteUser(form: FormData) {
  const me = await staff();
  const store = getStore();
  const u = await store.getUser(s(form, "id"));
  if (!u) back("/yonetim/kullanicilar", "Kullanıcı bulunamadı.");
  if (u.id === me.id) back("/yonetim/kullanicilar", "Kendi hesabınızı silemezsiniz.");
  if (me.role !== "admin" && u.role !== "student") back("/yonetim/kullanicilar", "Yetkiniz yok.");
  await store.removeUser(u.id);
  back("/yonetim/kullanicilar", "Kullanıcı ve ilerleme verileri silindi.", true);
}
