"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AudioControl } from "@/components/AudioControl";
import { ParticleField } from "@/components/ParticleField";
import { Timeline } from "@/components/Timeline";
import { SCENES, type Scene } from "@/lib/scenes";

const AUDIO_TRACK =
  "https://cdn.pixabay.com/download/audio/2023/06/05/audio_6bf9ce0a5a.mp3?filename=road-to-the-dream-146286.mp3";

export function VideoExperience() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [elapsed, setElapsed] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [isMuted, setMuted] = useState(true);
  const totalDuration = useMemo(() => SCENES.reduce((sum, scene) => sum + scene.duration, 0), []);
  const cumulativeDurations = useMemo(() => {
    const totals: number[] = [];
    SCENES.reduce((acc, scene) => {
      const next = acc + scene.duration;
      totals.push(next);
      return next;
    }, 0);
    return totals;
  }, []);

  useEffect(() => {
    let isMounted = true;
    let raf: number;
    let offset = performance.now();

    const update = (now: number) => {
      if (!isMounted) return;
      const seconds = (now - offset) / 1000;
      if (seconds >= totalDuration + 4) {
        offset = now;
        setElapsed(0);
        setCycle((prev) => prev + 1);
      } else {
        setElapsed(Math.min(seconds, totalDuration));
      }
      raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);

    return () => {
      isMounted = false;
      cancelAnimationFrame(raf);
    };
  }, [totalDuration]);

  const activeIndex = useMemo(() => {
    const index = cumulativeDurations.findIndex((duration) => elapsed < duration);
    return index === -1 ? SCENES.length - 1 : index;
  }, [elapsed, cumulativeDurations]);

  const activeScene = SCENES[activeIndex];
  const sceneStart = activeIndex === 0 ? 0 : cumulativeDurations[activeIndex - 1];
  const sceneElapsed = elapsed - sceneStart;
  const sceneProgress = Math.min(Math.max(sceneElapsed / activeScene.duration, 0), 1);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.volume = 0.65;
  }, []);

  const handleInteraction = () => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => setMuted(false))
        .catch(() => setMuted(true));
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <ParticleField />
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeScene.id}-${cycle}`}
            initial={{ opacity: 0, scale: 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 bg-cover bg-center will-change-transform"
            style={{
              backgroundImage: `url(${activeScene.background})`,
              filter: "saturate(115%) contrast(105%) brightness(85%)"
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-black/70" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(27,99,255,0.25),_transparent)]" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen px-6 md:px-12 lg:px-20 py-12">
        <header className="flex items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
              Family &amp; Friends Cycle Spot
            </span>
            <h1 className="mt-2 text-3xl md:text-5xl font-semibold font-[var(--font-playfair)]">
              Ride the Future
            </h1>
          </div>
          <AudioControl audioRef={audioRef} isMuted={isMuted} setMuted={setMuted} onInteract={handleInteraction} />
        </header>

        <div className="flex-1 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.section
              key={`${activeScene.id}-${cycle}-content`}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl"
            >
              <span className="text-xs uppercase tracking-[0.4em] text-white/60">
                {activeScene.subtitle ?? activeScene.label}
              </span>
              <motion.h2
                className="mt-4 text-3xl md:text-6xl font-semibold leading-tight"
                animate={{ textShadow: `0 0 ${30 + sceneProgress * 40}px rgba(255,255,255,0.35)` }}
              >
                {activeScene.title}
              </motion.h2>
              <p className="mt-6 text-base md:text-lg text-white/80 max-w-2xl leading-relaxed">
                {activeScene.description}
              </p>

              {activeScene.stats && (
                <div className="mt-8 flex flex-wrap gap-4">
                  {activeScene.stats.map((stat) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="backdrop-blur-md bg-white/10 border border-white/10 rounded-2xl px-5 py-4"
                      style={{
                        boxShadow: `0 0 40px ${activeScene.accent ?? "#ffffff20"}`
                      }}
                    >
                      <div className="text-xs uppercase tracking-[0.3em] text-white/50">{stat.label}</div>
                      <div className="mt-2 text-sm md:text-base font-medium text-white/90">{stat.value}</div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.section>
          </AnimatePresence>
        </div>

        <footer className="mt-12 space-y-6">
          <Timeline scenes={SCENES} totalDuration={totalDuration} elapsed={elapsed} />
          <div className="flex items-center justify-between flex-wrap gap-4 text-xs uppercase tracking-[0.4em] text-white/50">
            <span>Cinematic Promo • 82s</span>
            <span>Designed for Premium Retail Launch</span>
          </div>
        </footer>
      </div>

      <audio ref={audioRef} src={AUDIO_TRACK} playsInline preload="auto" />
    </main>
  );
}
