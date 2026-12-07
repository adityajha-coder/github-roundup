"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export const MUSIC_TRACKS = [
  { label: "Music 1", src: "/music/music-1.mp3" },
  { label: "Music 2", src: "/music/music-2.mp3" },
  { label: "Music 3", src: "/music/music-3.mp3" },
  { label: "Music 4", src: "/music/music-4.mp3" },
  { label: "Music 5", src: "/music/music-5.mp3" },
] as const;

export default function MusicToggle() {
  // 0..4 => Music 1..5, 5 => No Music
  const [idx, setIdx] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const reduce = useReducedMotion();

  const track = idx < MUSIC_TRACKS.length ? MUSIC_TRACKS[idx] : null;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!track) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      setBlocked(false);
      return;
    }

    audio.src = track.src;
    audio.volume = 0.35;
    audio.play().then(
      () => setBlocked(false),
      () => setBlocked(true),
    );
  }, [track]);

  useEffect(() => {
    if (!blocked || !track) return;
    const resume = () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.play().then(
        () => setBlocked(false),
        () => undefined,
      );
    };
    window.addEventListener("pointerdown", resume, { once: true });
    window.addEventListener("keydown", resume, { once: true });
    return () => {
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
    };
  }, [blocked, track]);

  const cycle = () => {
    setIdx((i) => (i + 1) % (MUSIC_TRACKS.length + 1));
  };

  return (
    <>
      <audio ref={audioRef} loop preload="none" onError={() => setBlocked(false)} />
      <button
        type="button"
        data-act="music"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={cycle}
        aria-label={track ? `Playing ${track.label}. Tap to switch music.` : "Music off. Tap to play Music 1."}
        title={track ? `${track.label} (tap to switch)` : "No Music (tap for Music 1)"}
        className="flex items-center gap-[1.5cqw] rounded-full border border-white/25 bg-black/40 px-[2.4cqw] py-[.95cqw] font-mono text-[2.3cqw] font-bold tracking-[.04em] text-white/90 backdrop-blur-md transition hover:bg-black/55 active:scale-95"
      >
        {track ? (
          <>
            <span className="flex h-[2.2cqw] items-end gap-[.4cqw]" aria-hidden>
              {[0.55, 1, 0.7].map((h, i) =>
                reduce || blocked ? (
                  <span
                    key={i}
                    className="w-[.42cqw] rounded-full bg-lime"
                    style={{ height: `${h * 100}%` }}
                  />
                ) : (
                  <motion.span
                    key={i}
                    className="w-[.42cqw] origin-bottom rounded-full bg-lime"
                    animate={{ scaleY: [0.35, 1, 0.45, 0.9, 0.35] }}
                    transition={{
                      duration: 0.95,
                      repeat: Infinity,
                      delay: i * 0.16,
                      ease: "easeInOut",
                    }}
                    style={{ height: "100%" }}
                  />
                ),
              )}
            </span>
            <span>{track.label}</span>
          </>
        ) : (
          <span className="text-white/70">No Music</span>
        )}
      </button>
    </>
  );
}

