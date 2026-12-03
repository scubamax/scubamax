import type { Attempt, Catalog, ProgressData, User } from "@/lib/types";

export type CatalogCollection = keyof Catalog;

export interface Store {
  mode: "local" | "supabase";
  getCatalog(): Promise<Catalog>;
  upsert<K extends CatalogCollection>(collection: K, item: Catalog[K][number]): Promise<void>;
  remove(collection: CatalogCollection, id: string | number): Promise<void>;
  importSeed(overwrite: boolean): Promise<{ added: number; updated: number }>;

  listUsers(): Promise<User[]>;
  getUser(id: string): Promise<User | null>;
  getUserByUsername(username: string): Promise<User | null>;
  upsertUser(user: User): Promise<void>;
  removeUser(id: string): Promise<void>;

  addAttempt(attempt: Attempt): Promise<void>;
  listAttempts(filter?: { userId?: string; limit?: number }): Promise<Attempt[]>;

  getProgress(userId: string): Promise<ProgressData | null>;
  saveProgress(userId: string, data: ProgressData): Promise<void>;

  incrementView(topicId: string): Promise<void>;
  getViews(): Promise<Record<string, number>>;

  saveFile(name: string, data: Buffer, contentType: string): Promise<string>;
}
