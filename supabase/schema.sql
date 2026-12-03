-- Başarılı Beyinler – PostgreSQL / Supabase veritabanı şeması
-- Supabase panelinde SQL Editor'e yapıştırıp çalıştırın.
-- Uygulama tüm yazma işlemlerini sunucu tarafında SUPABASE_SERVICE_ROLE_KEY ile yapar.
-- RLS açıktır: anonim istemciler yalnızca yayımlanmış içeriği okuyabilir; kullanıcı, sonuç ve ilerleme tablolarına doğrudan erişemez.

create table if not exists grades (
  id integer primary key,
  name text not null,
  description text not null default '',
  color text not null default 'blue',
  sort integer not null default 0
);

create table if not exists subjects (
  id text primary key,
  grade_id integer not null references grades(id) on delete cascade,
  name text not null,
  icon text not null default '📘',
  color text not null default 'blue',
  program text not null default 'maarif-2024',
  program_note text not null default '',
  sort integer not null default 0
);

create table if not exists units (
  id text primary key,
  subject_id text not null references subjects(id) on delete cascade,
  name text not null,
  sort integer not null default 0,
  source_url text
);

create table if not exists topics (
  id text primary key,
  unit_id text not null references units(id) on delete cascade,
  subject_id text not null references subjects(id) on delete cascade,
  grade_id integer not null references grades(id) on delete cascade,
  title text not null,
  summary text not null default '',
  sort integer not null default 0,
  status text not null default 'draft' check (status in ('published','draft','planned')),
  outcomes jsonb not null default '[]',
  video jsonb not null default '{"scenes":[]}',
  content jsonb,
  sources jsonb not null default '[]',
  attachments jsonb not null default '[]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists topics_unit_idx on topics(unit_id);

create table if not exists questions (
  id text primary key,
  topic_id text not null references topics(id) on delete cascade,
  grade_id integer not null,
  subject_id text not null,
  stem text not null,
  options jsonb not null,
  answer integer not null,
  explanation text not null default '',
  outcome_code text not null default '',
  difficulty text not null check (difficulty in ('kolay','orta','zor','yeni-nesil')),
  pool text not null default 'tarama' check (pool in ('tarama','degerlendirme','genel'))
);
create index if not exists questions_topic_idx on questions(topic_id);

create table if not exists exams (
  id text primary key,
  title text not null,
  type text not null,
  grade_id integer not null,
  description text not null default '',
  duration_min integer not null default 30,
  mode text not null default 'rules',
  rules jsonb not null default '{"count":20}',
  question_ids jsonb not null default '[]',
  published boolean not null default true,
  sort integer not null default 0
);

-- Uygulama kullanıcıları (yönetici, öğretmen, öğrenci).
-- Öğrencilerden e-posta istenmez; hesabı veli/öğretmen açar ve veli onayı kaydedilir.
create table if not exists app_users (
  id text primary key,
  role text not null check (role in ('admin','teacher','student')),
  username text not null unique,
  display_name text not null,
  password_hash text not null,
  grade_id integer,
  parent_consent boolean default false,
  created_by text,
  created_at timestamptz not null default now()
);

create table if not exists attempts (
  id text primary key,
  exam_id text not null,
  exam_title text not null,
  exam_type text not null,
  user_id text references app_users(id) on delete set null,
  guest_name text,
  grade_id integer not null,
  started_at timestamptz not null,
  finished_at timestamptz not null,
  duration_sec integer not null default 0,
  answers jsonb not null,
  questions jsonb not null,
  result jsonb not null
);
create index if not exists attempts_user_idx on attempts(user_id, finished_at desc);

create table if not exists progress (
  user_id text primary key references app_users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists topic_views (
  topic_id text primary key,
  views integer not null default 0
);

create or replace function increment_topic_view(p_topic_id text) returns void
language sql security definer as $$
  insert into topic_views(topic_id, views) values (p_topic_id, 1)
  on conflict (topic_id) do update set views = topic_views.views + 1;
$$;

-- Satır düzeyi güvenlik
alter table grades enable row level security;
alter table subjects enable row level security;
alter table units enable row level security;
alter table topics enable row level security;
alter table questions enable row level security;
alter table exams enable row level security;
alter table app_users enable row level security;
alter table attempts enable row level security;
alter table progress enable row level security;
alter table topic_views enable row level security;

-- Herkese açık okuma yalnızca müfredat yapısı ve yayımlanmış konular için.
-- Sorular (cevap anahtarı içerdiği için) herkese açık DEĞİLDİR; yalnızca sunucu okur.
drop policy if exists "public read grades" on grades;
create policy "public read grades" on grades for select using (true);
drop policy if exists "public read subjects" on subjects;
create policy "public read subjects" on subjects for select using (true);
drop policy if exists "public read units" on units;
create policy "public read units" on units for select using (true);
drop policy if exists "public read topics" on topics;
create policy "public read topics" on topics for select using (status = 'published');

-- Dosyalar için herkese açık okunabilir depolama alanı (PDF, sunum, görsel)
insert into storage.buckets (id, name, public)
values ('materials', 'materials', true)
on conflict (id) do nothing;
