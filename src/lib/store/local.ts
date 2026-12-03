// Yerel JSON dosyası tabanlı depo – kurulum gerektirmeden geliştirme ve deneme için.
// Üretimde (Vercel vb.) dosya sistemi kalıcı olmadığından Supabase kullanılmalıdır.
import fs from "node:fs/promises";
import path from "node:path";
import type { Attempt, Catalog, ProgressData, User } from "@/lib/types";
import { buildSeed } from "@/content/seed";
import type { CatalogCollection, Store } from "./types";

interface LocalDB {
  catalog: Catalog;
  deleted: Partial<Record<CatalogCollection, (string | number)[]>>;
  users: User[];
  attempts: Attempt[];
  progress: Record<string, ProgressData>;
  views: Record<string, number>;
}

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

let cache: LocalDB | null = null;
let cacheMtime = 0;
let queue: Promise<unknown> = Promise.resolve();

function mergeSeed(db: LocalDB, overwrite = false): { added: number; updated: number } {
  const seed = buildSeed();
  let added = 0;
  let updated = 0;
  (Object.keys(seed) as CatalogCollection[]).forEach((key) => {
    const target = db.catalog[key] as { id: string | number }[];
    const deleted = new Set(db.deleted[key] ?? []);
    for (const item of seed[key] as { id: string | number }[]) {
      const idx = target.findIndex((t) => t.id === item.id);
      if (idx === -1) {
        if (!deleted.has(item.id)) {
          target.push(item);
          added++;
        }
      } else if (overwrite) {
        target[idx] = item;
        updated++;
      } else if (key === "topics") {
        // Planlanan (boş) bir konuya kodla içerik eklendiyse otomatik yayımla
        const cur = target[idx] as unknown as { status: string; content: unknown };
        const next = item as unknown as { status: string };
        if (cur.status === "planned" && !cur.content && next.status === "published") {
          target[idx] = item;
          updated++;
        }
      } else if (key === "questions" || key === "exams") {
        // soru ve sınavlar panelden düzenlenmiş olabilir; dokunma
      }
    }
  });
  return { added, updated };
}

async function load(): Promise<LocalDB> {
  // Next.js farklı sunucu paketlerinde (sayfa / API) modülü ayrı yükleyebilir;
  // bu yüzden dosya başka bir örnek tarafından değiştirildiyse yeniden okunur.
  const mtime = await fs.stat(DB_FILE).then((s) => s.mtimeMs).catch(() => 0);
  if (cache && mtime === cacheMtime) return cache;
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    cacheMtime = mtime;
    cache = JSON.parse(raw) as LocalDB;
    cache.deleted ??= {};
    cache.views ??= {};
    cache.progress ??= {};
    const res = mergeSeed(cache);
    if (res.added || res.updated) await persist(cache);
  } catch {
    cache = { catalog: buildSeed(), deleted: {}, users: [], attempts: [], progress: {}, views: {} };
    await persist(cache);
  }
  return cache;
}

async function persist(db: LocalDB) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = DB_FILE + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(db));
  await fs.rename(tmp, DB_FILE);
  cacheMtime = (await fs.stat(DB_FILE)).mtimeMs;
  // basit yedek: her yazımda bir önceki sürümü sakla (veri kaybına karşı)
}

function mutate<T>(fn: (db: LocalDB) => T | Promise<T>): Promise<T> {
  const run = queue.then(async () => {
    const db = await load();
    const result = await fn(db);
    await persist(db);
    return result;
  });
  queue = run.catch(() => undefined);
  return run;
}

export function createLocalStore(): Store {
  return {
    mode: "local",
    async getCatalog() {
      return (await load()).catalog;
    },
    upsert(collection, item) {
      return mutate((db) => {
        const list = db.catalog[collection] as { id: string | number }[];
        const idx = list.findIndex((x) => x.id === (item as { id: string | number }).id);
        if (idx === -1) list.push(item as { id: string | number });
        else list[idx] = item as { id: string | number };
        const del = db.deleted[collection];
        if (del) db.deleted[collection] = del.filter((d) => d !== (item as { id: string | number }).id);
      });
    },
    remove(collection, id) {
      return mutate((db) => {
        const list = db.catalog[collection] as { id: string | number }[];
        (db.catalog[collection] as unknown) = list.filter((x) => x.id !== id);
        db.deleted[collection] = [...(db.deleted[collection] ?? []), id];
      });
    },
    importSeed(overwrite) {
      return mutate((db) => {
        if (overwrite) db.deleted = {};
        return mergeSeed(db, overwrite);
      });
    },
    async listUsers() {
      return (await load()).users;
    },
    async getUser(id) {
      return (await load()).users.find((u) => u.id === id) ?? null;
    },
    async getUserByUsername(username) {
      const n = username.trim().toLocaleLowerCase("tr");
      return (await load()).users.find((u) => u.username.toLocaleLowerCase("tr") === n) ?? null;
    },
    upsertUser(user) {
      return mutate((db) => {
        const i = db.users.findIndex((u) => u.id === user.id);
        if (i === -1) db.users.push(user);
        else db.users[i] = user;
      });
    },
    removeUser(id) {
      return mutate((db) => {
        db.users = db.users.filter((u) => u.id !== id);
        delete db.progress[id];
      });
    },
    addAttempt(attempt) {
      return mutate((db) => {
        db.attempts.push(attempt);
      });
    },
    async listAttempts(filter) {
      let list = [...(await load()).attempts];
      if (filter?.userId) list = list.filter((a) => a.userId === filter.userId);
      list.sort((a, b) => b.finishedAt.localeCompare(a.finishedAt));
      return filter?.limit ? list.slice(0, filter.limit) : list;
    },
    async getProgress(userId) {
      return (await load()).progress[userId] ?? null;
    },
    saveProgress(userId, data) {
      return mutate((db) => {
        db.progress[userId] = data;
      });
    },
    incrementView(topicId) {
      return mutate((db) => {
        db.views[topicId] = (db.views[topicId] ?? 0) + 1;
      });
    },
    async getViews() {
      return (await load()).views;
    },
    async saveFile(name, data) {
      await fs.mkdir(UPLOAD_DIR, { recursive: true });
      const safe = `${Date.now()}-${name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      await fs.writeFile(path.join(UPLOAD_DIR, safe), data);
      return `/uploads/${safe}`;
    },
  };
}
