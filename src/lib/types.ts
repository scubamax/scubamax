// Başarılı Beyinler – temel veri tipleri

export type GradeId = number;
export type Difficulty = "kolay" | "orta" | "zor" | "yeni-nesil";
export type QuestionPool = "tarama" | "degerlendirme" | "genel";
export type TopicStatus = "published" | "draft" | "planned";
export type ProgramTag = "maarif-2024" | "meb-2018";

export interface Grade {
  id: GradeId;
  name: string;
  description: string;
  color: string;
  sort: number;
}

export interface Subject {
  id: string;
  gradeId: GradeId;
  name: string;
  icon: string; // emoji
  color: string; // tema rengi anahtarı: blue | orange | green | yellow | purple | pink | teal | red
  program: ProgramTag;
  programNote: string;
  sort: number;
}

export interface Unit {
  id: string;
  subjectId: string;
  name: string;
  sort: number;
  sourceUrl?: string;
}

export interface Outcome {
  code: string;
  text: string;
  verified?: boolean; // MEB kaynağından birebir kontrol edildi mi
}

export interface Source {
  title: string;
  url?: string;
  note?: string;
}

export interface VideoScene {
  title: string;
  narration: string; // öğretmen anlatımı (sesli okunur)
  visual: string; // ekranda görünen ana metin / görsel betimi
  emoji?: string;
}

export interface VideoInfo {
  // Doğrulanmış gömülebilir video (YouTube vb.)
  url?: string;
  provider?: string;
  verifiedAt?: string; // ISO tarih – bağlantı ne zaman kontrol edildi
  // Video yoksa / ek olarak: animasyonlu anlatım senaryosu
  scenes: VideoScene[];
}

export interface Slide {
  title: string;
  emoji?: string;
  kind?: "info" | "example" | "tip" | "fun";
  bullets: string[];
}

export interface ConceptMap {
  center: string;
  branches: { label: string; items: string[] }[];
}

export interface InfoCard {
  front: string;
  back: string;
  emoji?: string;
}

export interface LessonSection {
  heading: string;
  body: string; // basit markdown: **kalın**, satır sonları, "- " madde
  important?: string;
}

export interface WorkedExample {
  question: string;
  steps: string[];
  answer: string;
}

export interface Lesson {
  intro: string;
  goals: string[];
  sections: LessonSection[];
  examples: WorkedExample[];
  dailyLife: string[];
  summary: string[];
  selfCheck: string[]; // "Kendini dene" mini etkinlik soruları (cevaplı)
  selfCheckAnswers: string[];
}

export interface Activities {
  trueFalse: { statement: string; answer: boolean; explain: string }[];
  matching: { left: string; right: string }[];
  fillBlanks: { text: string; answer: string; options: string[] }[]; // text içinde "___"
  wordSearch: { words: string[]; hint: string };
  dragDrop: { categories: string[]; items: { label: string; category: string }[] };
  quiz: { q: string; options: string[]; answer: number }[]; // eğlenceli bilgi yarışması
}

export interface TopicContent {
  lesson: Lesson;
  slides: Slide[];
  conceptMap: ConceptMap;
  infoCards: InfoCard[];
  activities: Activities;
}

export interface Attachment {
  id: string;
  kind: "pdf" | "sunum" | "gorsel" | "diger";
  title: string;
  url: string;
}

export interface Topic {
  id: string;
  unitId: string;
  subjectId: string;
  gradeId: GradeId;
  title: string;
  summary: string;
  sort: number;
  status: TopicStatus;
  outcomes: Outcome[];
  video: VideoInfo;
  content: TopicContent | null;
  sources: Source[];
  attachments: Attachment[];
  createdAt: string;
  updatedAt: string;
}

export interface Question {
  id: string;
  topicId: string;
  gradeId: GradeId;
  subjectId: string;
  stem: string;
  options: string[];
  answer: number; // doğru şık indeksi
  explanation: string;
  outcomeCode: string;
  difficulty: Difficulty;
  pool: QuestionPool;
}

export type ExamType =
  | "konu-tarama"
  | "unite"
  | "donem-sonu"
  | "genel-tekrar"
  | "sinif-deneme"
  | "karma"
  | "yeni-nesil"
  | "konu-degerlendirme";

export interface ExamRules {
  subjectIds?: string[];
  unitIds?: string[];
  topicIds?: string[];
  difficulties?: Difficulty[];
  pools?: QuestionPool[];
  count: number;
}

export interface Exam {
  id: string;
  title: string;
  type: ExamType;
  gradeId: GradeId;
  description: string;
  durationMin: number;
  mode: "rules" | "manual";
  rules: ExamRules;
  questionIds: string[];
  published: boolean;
  sort: number;
}

export type Role = "admin" | "teacher" | "student";

export interface User {
  id: string;
  role: Role;
  username: string;
  displayName: string;
  passwordHash: string;
  gradeId?: GradeId | null;
  parentConsent?: boolean;
  createdBy?: string | null;
  createdAt: string;
}

export type PublicUser = Omit<User, "passwordHash">;

export interface QuestionResult {
  questionId: string;
  topicId: string;
  subjectId: string;
  given: number | null;
  correct: number;
  isCorrect: boolean;
}

export interface AttemptResult {
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  percent: number;
  bySubject: { subjectId: string; name: string; total: number; correct: number; percent: number }[];
  byTopic: { topicId: string; title: string; total: number; correct: number; percent: number }[];
  weakTopics: { topicId: string; title: string; percent: number }[];
}

export interface Attempt {
  id: string;
  examId: string;
  examTitle: string;
  examType: ExamType;
  userId: string | null;
  guestName?: string | null;
  gradeId: GradeId;
  startedAt: string;
  finishedAt: string;
  durationSec: number;
  answers: Record<string, number | null>;
  questions: QuestionResult[];
  result: AttemptResult;
}

export interface TopicProgress {
  sections: string[]; // görüntülenen sekmeler
  video: boolean;
  activities: string[]; // tamamlanan etkinlik türleri
  completed: boolean;
  lastVisit: string;
}

export interface ProgressData {
  gradeId?: GradeId;
  topics: Record<string, TopicProgress>;
  lastTopicId?: string;
  dailyGoal: number; // günlük hedef: tamamlanacak etkinlik/test sayısı
  daily: Record<string, number>; // "2026-12-03": yapılan iş sayısı
  attempts: {
    id: string;
    examId: string;
    title: string;
    type: ExamType;
    date: string;
    percent: number;
    correct: number;
    total: number;
    weakTopics: { topicId: string; title: string }[];
  }[];
}

export interface Catalog {
  grades: Grade[];
  subjects: Subject[];
  units: Unit[];
  topics: Topic[];
  questions: Question[];
  exams: Exam[];
}

// Tarayıcıya giden, cevabı içermeyen soru
export interface PublicQuestion {
  id: string;
  stem: string;
  options: string[];
  subjectId: string;
  topicId: string;
  difficulty: Difficulty;
}
