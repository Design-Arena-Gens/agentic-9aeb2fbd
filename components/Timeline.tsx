"use client";

import { motion } from "framer-motion";
import type { Scene } from "@/lib/scenes";

type TimelineProps = {
  scenes: Scene[];
  totalDuration: number;
  elapsed: number;
};

export function Timeline({ scenes, totalDuration, elapsed }: TimelineProps) {
  let accumulated = 0;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1 text-xs uppercase tracking-[0.3em] text-white/60">
        <span>Timeline</span>
        <span>{formatTime(Math.min(elapsed, totalDuration))}</span>
      </div>
      <div className="relative h-2 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 bg-gradient-to-r from-primary to-accent"
          style={{ width: `${Math.min((elapsed / totalDuration) * 100, 100)}%` }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      </div>
      <div className="mt-3 grid grid-cols-4 md:grid-cols-8 gap-2 text-[0.6rem] uppercase tracking-[0.2em] text-white/40">
        {scenes.map((scene) => {
          accumulated += scene.duration;
          return (
            <div key={scene.id} className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <div className="h-1 w-full bg-white/20 rounded-full">
                  <motion.div
                    className="h-1 bg-white/80 rounded-full"
                    animate={{ width: Math.min(Math.max((elapsed - (accumulated - scene.duration)) / scene.duration, 0), 1) * 100 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                </div>
              </div>
              <span>{scene.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${secs}`;
}
