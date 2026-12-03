"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { VideoInfo } from "@/lib/types";
import { cx } from "@/lib/ui";

function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : null;
}

export function VideoLesson({ video, onWatched }: { video: VideoInfo; onWatched: () => void }) {
  return (
    <div className="space-y-6">
      {video.url && <EmbeddedVideo url={video.url} provider={video.provider} verifiedAt={video.verifiedAt} onWatched={onWatched} />}
      {video.scenes.length > 0 && <AnimatedLesson scenes={video.scenes} onWatched={onWatched} primary={!video.url} />}
      {video.scenes.length > 0 && (
        <details className="rounded-2xl bg-white border border-slate-200 p-4">
          <summary className="font-extrabold cursor-pointer">🎥 Video çekim senaryosu (öğretmenler ve içerik ekibi için)</summary>
          <ol className="mt-3 space-y-3 text-sm">
            {video.scenes.map((s, i) => (
              <li key={i} className="rounded-xl bg-slate-50 p-3">
                <div className="font-bold">Sahne {i + 1}: {s.title}</div>
                <div><span className="font-semibold">Ekranda:</span> {s.visual}</div>
                <div><span className="font-semibold">Anlatım:</span> {s.narration}</div>
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
}

function EmbeddedVideo({ url, provider, verifiedAt, onWatched }: { url: string; provider?: string; verifiedAt?: string; onWatched: () => void }) {
  const id = youtubeId(url);
  useEffect(() => {
    const t = setTimeout(onWatched, 60_000); // 1 dk açık kalan video izlendi sayılır
    return () => clearTimeout(t);
  }, [onWatched]);
  return (
    <div>
      <div className="aspect-video rounded-3xl overflow-hidden bg-black shadow-lg">
        {id ? (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
            title="Ders videosu"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video className="w-full h-full" src={url} controls onEnded={onWatched} />
        )}
      </div>
      <p className="text-xs text-slate-500 mt-2">
        Kaynak: {provider ?? "Bağlantı"} · <a className="underline" href={url} target="_blank" rel="noreferrer">orijinal bağlantı</a>
        {verifiedAt && ` · Bağlantı ${new Date(verifiedAt).toLocaleDateString("tr-TR")} tarihinde kontrol edildi`}
      </p>
    </div>
  );
}

function AnimatedLesson({ scenes, onWatched, primary }: { scenes: VideoInfo["scenes"]; onWatched: () => void; primary: boolean }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [voice, setVoice] = useState(true);
  const [canSpeak, setCanSpeak] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scene = scenes[i];

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setCanSpeak(typeof window !== "undefined" && "speechSynthesis" in window), []);

  const stop = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const next = useCallback(() => {
    setI((n) => {
      if (n + 1 >= scenes.length) {
        setPlaying(false);
        onWatched();
        return n;
      }
      return n + 1;
    });
  }, [scenes.length, onWatched]);

  useEffect(() => {
    if (!playing) return stop();
    stop();
    const fallback = () => {
      timer.current = setTimeout(next, Math.max(5000, scene.narration.length * 65));
    };
    if (voice && canSpeak) {
      const u = new SpeechSynthesisUtterance(scene.narration);
      u.lang = "tr-TR";
      u.rate = 0.95;
      const trVoice = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith("tr"));
      if (trVoice) u.voice = trVoice;
      u.onend = () => (timer.current = setTimeout(next, 700));
      u.onerror = fallback;
      window.speechSynthesis.speak(u);
    } else fallback();
    return stop;
  }, [playing, i, voice, canSpeak, scene, next, stop]);

  return (
    <div>
      {!primary && <h3 className="font-extrabold mb-2">Animasyonlu konu özeti</h3>}
      <div className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600 via-violet-600 to-fuchsia-500 text-white shadow-lg">
        <div key={i} className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-12 text-center animate-fade">
          <div className="text-6xl md:text-8xl animate-float" aria-hidden>{scene.emoji ?? "📘"}</div>
          <h3 className="text-2xl md:text-4xl font-black mt-4">{scene.title}</h3>
          <p className="mt-3 text-lg md:text-2xl font-bold bg-white/15 rounded-2xl px-4 py-2 max-w-3xl">{scene.visual}</p>
        </div>
        <div className="absolute top-3 left-3 text-xs font-bold bg-black/25 rounded-full px-3 py-1">
          🎬 Animasyonlu anlatım · Sahne {i + 1}/{scenes.length}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/20">
          <div className="h-full bg-yellow-300 transition-all" style={{ width: `${((i + 1) / scenes.length) * 100}%` }} />
        </div>
      </div>
      <p className="mt-3 rounded-2xl bg-white border border-slate-200 p-4 text-lg leading-relaxed" aria-live="polite">
        <span className="font-black text-violet-700">Öğretmen: </span>
        {scene.narration}
      </p>
      <div className="flex flex-wrap items-center gap-2 mt-3">
        <button onClick={() => { stop(); setI((n) => Math.max(0, n - 1)); }} className="px-4 py-3 rounded-xl bg-white border-2 border-slate-200 font-bold" aria-label="Önceki sahne">⏮ Önceki</button>
        <button onClick={() => setPlaying((p) => !p)} className="px-6 py-3 rounded-xl bg-violet-600 text-white font-extrabold text-lg">
          {playing ? "⏸ Duraklat" : i === 0 ? "▶ Dersi Başlat" : "▶ Devam Et"}
        </button>
        <button onClick={() => { stop(); next(); }} className="px-4 py-3 rounded-xl bg-white border-2 border-slate-200 font-bold" aria-label="Sonraki sahne">Sonraki ⏭</button>
        {canSpeak && (
          <label className="flex items-center gap-2 ml-auto font-bold text-sm cursor-pointer">
            <input type="checkbox" checked={voice} onChange={(e) => setVoice(e.target.checked)} className="w-5 h-5" /> 🔊 Sesli anlatım
          </label>
        )}
      </div>
      <div className="flex gap-1 mt-3" role="tablist" aria-label="Sahneler">
        {scenes.map((s, k) => (
          <button key={k} onClick={() => { stop(); setI(k); }} className={cx("h-2 flex-1 rounded-full", k <= i ? "bg-violet-500" : "bg-slate-200")} aria-label={`Sahne ${k + 1}: ${s.title}`} />
        ))}
      </div>
      {primary && (
        <p className="text-xs text-slate-500 mt-3">
          Bu konu için henüz doğrulanmış bir dış video bağlantısı eklenmedi. Yukarıdaki animasyonlu anlatım Başarılı Beyinler ekibinin özgün ders senaryosudur; sesli anlatım tarayıcınızın Türkçe ses motoruyla oluşturulur.
        </p>
      )}
    </div>
  );
}
