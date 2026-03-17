"use client";

import { useState, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

export default function SoundToggle() {
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleSound = () => {
    setIsAudioEnabled((prev) => !prev);
    if (!isAudioEnabled && audioRef.current) {
      audioRef.current.play().catch(() => {});
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  return (
    <>
      {/* Hidden ambient track placeholder */}
      <audio ref={audioRef} loop preload="auto">
        <source src="#" type="audio/mpeg" />
      </audio>

      <motion.button
        onClick={toggleSound}
        className="fixed bottom-6 left-6 z-[9500] w-12 h-12 rounded-full border border-[var(--color-neon-blue)] bg-black/40 backdrop-blur-md flex items-center justify-center text-[var(--color-neon-blue)] hover:bg-[var(--color-neon-blue)] hover:text-black transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Toggle Sound"
      >
        {isAudioEnabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </motion.button>
    </>
  );
}
