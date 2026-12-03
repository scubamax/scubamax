// Supabase (PostgreSQL) tabanlı depo. Şema: supabase/schema.sql
// Tüm yazma işlemleri sunucu tarafında service role anahtarıyla, uygulamanın kendi yetki kontrollerinden sonra yapılır.
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Attempt, Catalog, ProgressData, User } from "@/lib/types";
import { buildSeed } from "@/content/seed";
import type { CatalogCollection, Store } from "./types";

const TABLES: Record<CatalogCollection, string> = {
  grades: "grades",
  subjects: "subjects",
  units: "units",
  topics: "topics",
  questions: "questions",
  exams: "exams",
};

const snake = (s: string) => s.replace(/[A-Z]/g, (c) => "_" + c.toLowerCase());
const camel = (s: string) => s.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase());

function toRow(obj: object): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) if (v !== undefined) out[snake(k)] = v;
  return out;
}
function fromRow<T>(row: Record<string, unknown>): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(row)) if (v !== null) out[camel(k)] = v;
  return out as T;
}

let catalogCache: { at: number; data: Catalog } | null = null;
const CACHE_MS = 15_000;

export function createSupabaseStore(url: string, key: string): Store {
  const db: SupabaseClient = createClient(url, key, { auth: { persistSession: false } });
  const bucket = process.env.SUPABASE_BUCKET || "materials";

  async function selectAll<T>(table: string, order = "id"): Promise<T[]> {
    const rows: T[] = [];
    const page = 1000;
    for (let from = 0; ; from += page) {
      const { data, error } = await db.from(table).select("*").order(order).range(from, from + page - 1);
      if (error) throw new Error(`${table}: ${error.message}`);
      rows.push(...(data ?? []).map((r) => fromRow<T>(r)));
      if (!data || data.length < page) break;
    }
    return rows;
  }

  function invalidate() {
    catalogCache = null;
  }

  return {
    mode: "supabase",
    async getCatalog() {
      if (catalogCache && Date.now() - catalogCache.at < CACHE_MS) return catalogCache.data;
      const [grades, subjects, units, topics, questions, exams] = await Promise.all([
        selectAll<Catalog["grades"][number]>("grades"),
        selectAll<Catalog["subjects"][number]>("subjects"),
        selectAll<Catalog["units"][number]>("units"),
        selectAll<Catalog["topics"][number]>("topics"),
        selectAll<Catalog["questions"][number]>("questions"),
        selectAll<Catalog["exams"][number]>("exams"),
      ]);
      const data: Catalog = { grades, subjects, units, topics, questions, exams };
      for (const t of data.topics) {
        t.attachments ??= [];
        t.sources ??= [];
        t.content ??= null;
      }
      catalogCache = { at: Date.now(), data };
      return data;
    },
    async upsert(collection, item) {
      const { error } = await db.from(TABLES[collection]).upsert(toRow(item as object));
      if (error) throw new Error(error.message);
      invalidate();
    },
    async remove(collection, id) {
      const { error } = await db.from(TABLES[collection]).delete().eq("id", id);
      if (error) throw new Error(error.message);
      invalidate();
    },
    async importSeed(overwrite) {
      const seed = buildSeed();
      let added = 0;
      let updated = 0;
      for (const key of ["grades", "subjects", "units", "topics", "questions", "exams"] as CatalogCollection[]) {
        const existing = new Set((await selectAll<{ id: string | number }>(TABLES[key])).map((r) => r.id));
        const rows = (seed[key] as { id: string | number }[]).filter((r) => overwrite || !existing.has(r.id));
        for (const r of rows) {
          if (existing.has(r.id)) updated++;
          else added++;
        }
        for (let i = 0; i < rows.length; i += 200) {
          const { error } = await db.from(TABLES[key]).upsert(rows.slice(i, i + 200).map((r) => toRow(r)));
          if (error) throw new Error(`${key}: ${error.message}`);
        }
      }
      invalidate();
      return { added, updated };
    },
    async listUsers() {
      return selectAll<User>("app_users", "created_at");
    },
    async getUser(id) {
      const { data } = await db.from("app_users").select("*").eq("id", id).maybeSingle();
      return data ? fromRow<User>(data) : null;
    },
    async getUserByUsername(username) {
      const { data } = await db.from("app_users").select("*").ilike("username", username.trim()).maybeSingle();
      return data ? fromRow<User>(data) : null;
    },
    async upsertUser(user) {
      const { error } = await db.from("app_users").upsert(toRow(user));
      if (error) throw new Error(error.message);
    },
    async removeUser(id) {
      const { error } = await db.from("app_users").delete().eq("id", id);
      if (error) throw new Error(error.message);
    },
    async addAttempt(attempt) {
      const { error } = await db.from("attempts").insert(toRow(attempt));
      if (error) throw new Error(error.message);
    },
    async listAttempts(filter) {
      let q = db.from("attempts").select("*").order("finished_at", { ascending: false });
      if (filter?.userId) q = q.eq("user_id", filter.userId);
      q = q.limit(filter?.limit ?? 500);
      const { data, error } = await q;
      if (error) throw new Error(error.message);
      return (data ?? []).map((r) => fromRow<Attempt>(r));
    },
    async getProgress(userId) {
      const { data } = await db.from("progress").select("data").eq("user_id", userId).maybeSingle();
      return (data?.data as ProgressData) ?? null;
    },
    async saveProgress(userId, data) {
      const { error } = await db.from("progress").upsert({ user_id: userId, data, updated_at: new Date().toISOString() });
      if (error) throw new Error(error.message);
    },
    async incrementView(topicId) {
      await db.rpc("increment_topic_view", { p_topic_id: topicId });
    },
    async getViews() {
      const { data } = await db.from("topic_views").select("*");
      return Object.fromEntries((data ?? []).map((r: { topic_id: string; views: number }) => [r.topic_id, r.views]));
    },
    async saveFile(name, data, contentType) {
      const path = `${Date.now()}-${name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const { error } = await db.storage.from(bucket).upload(path, data, { contentType, upsert: false });
      if (error) throw new Error(error.message);
      return db.storage.from(bucket).getPublicUrl(path).data.publicUrl;
    },
  };
}
