"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type AudioControlProps = {
  audioRef: React.RefObject<HTMLAudioElement>;
  isMuted: boolean;
  setMuted: (value: boolean) => void;
  onInteract?: () => void;
};

export function AudioControl({ audioRef, isMuted, setMuted, onInteract }: AudioControlProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleCanPlay = () => setReady(true);
    audio.addEventListener("canplaythrough", handleCanPlay);
    audio.load();
    return () => {
      audio.removeEventListener("canplaythrough", handleCanPlay);
    };
  }, [audioRef]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted;
  }, [isMuted, audioRef]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => {
          setMuted(false);
          onInteract?.();
        })
        .catch(() => {
          setMuted(true);
        });
    } else {
      setMuted(!isMuted);
    }
  };

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm font-medium tracking-wide uppercase"
    >
      {ready ? (isMuted ? "Unmute Score" : "Mute Score") : "Loading Score..."}
    </motion.button>
  );
}
