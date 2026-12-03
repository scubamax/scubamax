"use client";
import { useMemo, useState } from "react";
import type { Activities as ActivitiesData } from "@/lib/types";
import { cx } from "@/lib/ui";

type Done = (kind: string) => void;

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed || 1;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function hash(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
}

function Card({ title, icon, children, done }: { title: string; icon: string; children: React.ReactNode; done?: boolean }) {
  return (
    <section className="rounded-3xl bg-white border-2 border-slate-200 p-5 md:p-6">
      <h3 className="text-xl font-black flex items-center gap-2">
        <span className="text-2xl" aria-hidden>{icon}</span> {title}
        {done && <span className="ml-auto text-sm font-bold px-3 py-1 rounded-full bg-green-100 text-green-800">Tamamlandı ✓</span>}
      </h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function TrueFalse({ items, onDone }: { items: ActivitiesData["trueFalse"]; onDone: Done }) {
  const [ans, setAns] = useState<Record<number, boolean>>({});
  const finished = Object.keys(ans).length === items.length;
  const score = items.filter((it, i) => ans[i] === it.answer).length;
  return (
    <Card title="Doğru mu, Yanlış mı?" icon="✅" done={finished}>
      <ol className="space-y-3">
        {items.map((it, i) => {
          const given = ans[i];
          const answered = given !== undefined;
          return (
            <li key={i} className={cx("rounded-2xl p-4 border-2", !answered ? "border-slate-200" : given === it.answer ? "border-green-400 bg-green-50" : "border-rose-300 bg-rose-50")}>
              <p className="font-bold">{i + 1}. {it.statement}</p>
              <div className="flex gap-2 mt-3">
                {[true, false].map((v) => (
                  <button
                    key={String(v)}
                    disabled={answered}
                    onClick={() => {
                      const next = { ...ans, [i]: v };
                      setAns(next);
                      if (Object.keys(next).length === items.length) onDone("dogru-yanlis");
                    }}
                    className={cx("px-5 py-2 rounded-xl font-extrabold border-2 transition", given === v ? (v === it.answer ? "bg-green-500 text-white border-green-500" : "bg-rose-500 text-white border-rose-500") : "bg-white border-slate-300 hover:border-blue-400 disabled:opacity-50")}
                  >
                    {v ? "Doğru" : "Yanlış"}
                  </button>
                ))}
              </div>
              {answered && <p className="text-sm mt-2">{given === it.answer ? "🎉 Harika!" : "💡"} {it.explain}</p>}
            </li>
          );
        })}
      </ol>
      {finished && <p className="mt-4 font-extrabold text-lg">Sonuç: {score}/{items.length}</p>}
    </Card>
  );
}

export function Matching({ pairs, onDone, seed }: { pairs: ActivitiesData["matching"]; onDone: Done; seed: string }) {
  const rights = useMemo(() => seededShuffle(pairs.map((p, i) => ({ text: p.right, idx: i })), hash(seed)), [pairs, seed]);
  const [selected, setSelected] = useState<number | null>(null);
  const [matched, setMatched] = useState<Record<number, number>>({}); // leftIdx -> rightIdx(original)
  const [wrong, setWrong] = useState<number | null>(null);
  const done = Object.keys(matched).length === pairs.length;

  function pick(rightIdx: number) {
    if (selected === null) return;
    if (pairs[selected].right === pairs[rightIdx].right) {
      const next = { ...matched, [selected]: rightIdx };
      setMatched(next);
      setSelected(null);
      if (Object.keys(next).length === pairs.length) onDone("eslestirme");
    } else {
      setWrong(rightIdx);
      setTimeout(() => setWrong(null), 600);
    }
  }
  const usedRight = new Set(Object.values(matched));
  return (
    <Card title="Eşleştirme" icon="🔗" done={done}>
      <p className="text-sm text-slate-600 mb-3">Önce soldan bir kart seç, sonra sağdan eşini bul.</p>
      <div className="grid grid-cols-2 gap-3 md:gap-6">
        <div className="space-y-2">
          {pairs.map((p, i) => (
            <button
              key={i}
              disabled={matched[i] !== undefined}
              onClick={() => setSelected(i)}
              className={cx("w-full text-left p-3 rounded-2xl border-2 font-bold transition", matched[i] !== undefined ? "bg-green-100 border-green-400 text-green-900" : selected === i ? "bg-blue-100 border-blue-500" : "bg-white border-slate-200 hover:border-blue-300")}
            >
              {p.left}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {rights.map((r) => (
            <button
              key={r.idx}
              disabled={usedRight.has(r.idx) || selected === null}
              onClick={() => pick(r.idx)}
              className={cx("w-full text-left p-3 rounded-2xl border-2 font-bold transition", usedRight.has(r.idx) ? "bg-green-100 border-green-400 text-green-900" : wrong === r.idx ? "bg-rose-100 border-rose-400 animate-pop" : "bg-white border-slate-200 hover:border-orange-300 disabled:cursor-not-allowed")}
            >
              {r.text}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function FillBlanks({ items, onDone }: { items: ActivitiesData["fillBlanks"]; onDone: Done }) {
  const [ans, setAns] = useState<Record<number, string>>({});
  const done = items.every((it, i) => ans[i] === it.answer);
  return (
    <Card title="Boşluk Doldurma" icon="✏️" done={done}>
      <ol className="space-y-4">
        {items.map((it, i) => {
          const [before, after] = it.text.split("___");
          const given = ans[i];
          return (
            <li key={i} className="rounded-2xl p-4 bg-slate-50">
              <p className="font-bold text-lg">
                {before}
                <span className={cx("inline-block min-w-16 mx-1 px-2 border-b-4 text-center", given === undefined ? "border-slate-300 text-slate-400" : given === it.answer ? "border-green-500 text-green-700" : "border-rose-400 text-rose-600")}>
                  {given ?? "?"}
                </span>
                {after}
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {it.options.map((o) => (
                  <button
                    key={o}
                    onClick={() => {
                      const next = { ...ans, [i]: o };
                      setAns(next);
                      if (items.every((x, k) => next[k] === x.answer)) onDone("bosluk-doldurma");
                    }}
                    className={cx("px-4 py-2 rounded-xl border-2 font-bold", given === o ? (o === it.answer ? "bg-green-500 border-green-500 text-white" : "bg-rose-500 border-rose-500 text-white") : "bg-white border-slate-300 hover:border-blue-400")}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

const TR_ALPHABET = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ";

function buildGrid(words: string[], seed: number) {
  const size = Math.max(10, ...words.map((w) => [...w].length + 1));
  let s = seed || 7;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(""));
  const placed: { word: string; cells: [number, number][] }[] = [];
  for (const w of words) {
    const letters = [...w];
    for (let attempt = 0; attempt < 200; attempt++) {
      const dir = rnd() < 0.5 ? [0, 1] : [1, 0];
      const r = Math.floor(rnd() * (size - (dir[0] ? letters.length : 0)));
      const c = Math.floor(rnd() * (size - (dir[1] ? letters.length : 0)));
      const cells: [number, number][] = letters.map((_, k) => [r + dir[0] * k, c + dir[1] * k]);
      if (cells.every(([y, x], k) => grid[y][x] === "" || grid[y][x] === letters[k])) {
        cells.forEach(([y, x], k) => (grid[y][x] = letters[k]));
        placed.push({ word: w, cells });
        break;
      }
    }
  }
  const alphabet = [...TR_ALPHABET];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!grid[y][x]) grid[y][x] = alphabet[Math.floor(rnd() * alphabet.length)];
  return { grid, placed, size };
}

export function WordSearch({ data, onDone, seed }: { data: ActivitiesData["wordSearch"]; onDone: Done; seed: string }) {
  const { grid, placed, size } = useMemo(() => buildGrid(data.words, hash(seed)), [data.words, seed]);
  const [start, setStart] = useState<[number, number] | null>(null);
  const [found, setFound] = useState<string[]>([]);
  const foundCells = new Set(placed.filter((p) => found.includes(p.word)).flatMap((p) => p.cells.map(([y, x]) => `${y}-${x}`)));
  const done = found.length === placed.length;

  function click(y: number, x: number) {
    if (!start) return setStart([y, x]);
    const [y0, x0] = start;
    setStart(null);
    for (const p of placed) {
      const first = p.cells[0];
      const last = p.cells[p.cells.length - 1];
      const match = (first[0] === y0 && first[1] === x0 && last[0] === y && last[1] === x) || (last[0] === y0 && last[1] === x0 && first[0] === y && first[1] === x);
      if (match && !found.includes(p.word)) {
        const next = [...found, p.word];
        setFound(next);
        if (next.length === placed.length) onDone("kelime-bulmaca");
      }
    }
  }
  return (
    <Card title="Kelime Bulmaca" icon="🔤" done={done}>
      <p className="text-sm text-slate-600">{data.hint} Kelimenin <strong>ilk harfine</strong>, sonra <strong>son harfine</strong> dokun. Kelimeler soldan sağa veya yukarıdan aşağıya gizli.</p>
      <div className="flex flex-col lg:flex-row gap-6 mt-4">
        <div className="grid gap-1 select-none w-full max-w-md" style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }} role="grid" aria-label="Kelime bulmaca tablosu">
          {grid.map((row, y) =>
            row.map((ch, x) => {
              const key = `${y}-${x}`;
              const isStart = start && start[0] === y && start[1] === x;
              return (
                <button
                  key={key}
                  onClick={() => click(y, x)}
                  className={cx("aspect-square rounded-md text-sm md:text-base font-extrabold flex items-center justify-center border", foundCells.has(key) ? "bg-yellow-300 border-yellow-400" : isStart ? "bg-blue-500 text-white border-blue-600" : "bg-slate-50 border-slate-200 hover:bg-blue-50")}
                  aria-label={`${ch}, satır ${y + 1}, sütun ${x + 1}`}
                >
                  {ch}
                </button>
              );
            }),
          )}
        </div>
        <ul className="flex flex-wrap lg:flex-col gap-2">
          {placed.map((p) => (
            <li key={p.word} className={cx("px-3 py-2 rounded-xl font-bold", found.includes(p.word) ? "bg-green-100 text-green-800 line-through" : "bg-slate-100")}>
              {p.word}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

export function DragDrop({ data, onDone, seed }: { data: ActivitiesData["dragDrop"]; onDone: Done; seed: string }) {
  const items = useMemo(() => seededShuffle(data.items, hash(seed) + 3), [data.items, seed]);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [held, setHeld] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const done = Object.keys(placed).length === items.length;

  function drop(label: string, category: string) {
    const item = items.find((i) => i.label === label);
    if (!item || placed[label]) return;
    if (item.category === category) {
      const next = { ...placed, [label]: category };
      setPlaced(next);
      if (Object.keys(next).length === items.length) onDone("surukle-birak");
    } else {
      setFlash(label);
      setTimeout(() => setFlash(null), 700);
    }
    setHeld(null);
  }
  return (
    <Card title="Sürükle ve Bırak" icon="🧲" done={done}>
      <p className="text-sm text-slate-600 mb-3">Kartları doğru kutuya sürükle. Dokunmatik ekranda önce karta, sonra kutuya dokunabilirsin.</p>
      <div className="flex flex-wrap gap-2 min-h-12 p-3 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300">
        {items.filter((i) => !placed[i.label]).map((i) => (
          <button
            key={i.label}
            draggable
            onDragStart={(e) => e.dataTransfer.setData("text/plain", i.label)}
            onClick={() => setHeld(i.label)}
            className={cx("px-4 py-2 rounded-xl font-bold shadow-sm border-2 cursor-grab", held === i.label ? "bg-blue-500 text-white border-blue-600" : flash === i.label ? "bg-rose-200 border-rose-400 animate-pop" : "bg-white border-slate-200")}
          >
            {i.label}
          </button>
        ))}
        {done && <span className="font-bold text-green-700">Hepsi yerleşti! 🎉</span>}
      </div>
      <div className="grid gap-3 mt-4" style={{ gridTemplateColumns: `repeat(${Math.min(data.categories.length, 3)}, minmax(0, 1fr))` }}>
        {data.categories.map((cat) => (
          <div
            key={cat}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => drop(e.dataTransfer.getData("text/plain"), cat)}
            onClick={() => held && drop(held, cat)}
            className={cx("rounded-2xl p-3 min-h-32 border-2 transition cursor-pointer", held ? "border-blue-400 bg-blue-50" : "border-slate-200 bg-white")}
            role="button"
            aria-label={`${cat} kutusu`}
          >
            <div className="font-extrabold text-center mb-2">{cat}</div>
            <div className="flex flex-wrap gap-2 justify-center">
              {Object.entries(placed).filter(([, c]) => c === cat).map(([l]) => (
                <span key={l} className="px-3 py-1 rounded-lg bg-green-100 text-green-800 font-bold">{l}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function Quiz({ items, onDone }: { items: ActivitiesData["quiz"]; onDone: Done }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [given, setGiven] = useState<number | null>(null);
  const finished = i >= items.length;
  const q = items[i];
  return (
    <Card title="Bilgi Yarışması" icon="🏆" done={finished}>
      {finished ? (
        <div className="text-center py-6">
          <div className="text-6xl animate-pop">{score === items.length ? "🏆" : score >= items.length / 2 ? "🥈" : "💪"}</div>
          <p className="text-2xl font-black mt-2">{score}/{items.length} puan!</p>
          <button onClick={() => { setI(0); setScore(0); setGiven(null); }} className="mt-4 px-5 py-2 rounded-xl bg-blue-600 text-white font-bold">Tekrar oyna</button>
        </div>
      ) : (
        <div>
          <div className="flex justify-between text-sm font-bold text-slate-500"><span>Soru {i + 1}/{items.length}</span><span>⭐ {score}</span></div>
          <p className="text-xl font-extrabold mt-2">{q.q}</p>
          <div className="grid sm:grid-cols-3 gap-3 mt-4">
            {q.options.map((o, k) => (
              <button
                key={k}
                disabled={given !== null}
                onClick={() => {
                  setGiven(k);
                  if (k === q.answer) setScore((s) => s + 1);
                  setTimeout(() => {
                    setGiven(null);
                    setI((n) => {
                      if (n + 1 >= items.length) onDone("bilgi-yarismasi");
                      return n + 1;
                    });
                  }, 900);
                }}
                className={cx("p-4 rounded-2xl border-2 font-extrabold text-lg transition", given === null ? "bg-white border-slate-200 hover:border-violet-400 hover:-translate-y-0.5" : k === q.answer ? "bg-green-500 text-white border-green-500" : given === k ? "bg-rose-500 text-white border-rose-500" : "bg-white border-slate-200 opacity-60")}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
