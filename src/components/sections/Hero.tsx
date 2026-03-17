"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const skills = ["DevOps Engineer", "Cloud Enthusiast", "Full Stack Developer", "Automation Expert"];

export default function Hero() {
  const [skillIndex, setSkillIndex] = useState(0);
  const [textText, setTextText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, size: number, duration: number}>>([]);
  
  useEffect(() => {
    // Generate particles only on the client side to avoid SSR hydration mismatch
    setParticles(Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 20 + 10,
    })));
  }, []);

  useEffect(() => {
    const activeWord = skills[skillIndex];
    let timing = 150;

    if (isDeleting) {
      timing = 50;
    }

    if (!isDeleting && textText === activeWord) {
      timing = 2000;
      setTimeout(() => setIsDeleting(true), timing);
      return;
    } else if (isDeleting && textText === "") {
      setIsDeleting(false);
      setSkillIndex((prev) => (prev + 1) % skills.length);
      timing = 500;
      return;
    }

    const timeout = setTimeout(() => {
      setTextText(activeWord.substring(0, textText.length + (isDeleting ? -1 : 1)));
    }, timing);

    return () => clearTimeout(timeout);
  }, [textText, isDeleting, skillIndex]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 w-full">
      {/* Background Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-[var(--color-neon-blue)] opacity-30 mix-blend-screen pointer-events-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: ["0%", "-100%"],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      <div className="z-10 text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-[var(--color-neon-purple)] font-mono text-xl mb-4 tracking-wider"
        >
          // INITIALIZING USER PROFILE //
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold font-cyber mb-6 neon-text-blue tracking-tighter uppercase"
        >
          Sunku Giridhar <br className="md:hidden" />
          <span className="text-white neon-text-green">Shanmukh</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="h-12 flex items-center justify-center text-xl md:text-3xl font-mono text-neutral-300"
        >
          <span className="mr-2">&gt;</span>
          <span>{textText}</span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="w-4 h-8 bg-[var(--color-neon-blue)] block ml-1"
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <div className="w-6 h-10 border-2 border-[var(--color-neon-blue)] rounded-full flex justify-center p-1 opacity-60">
          <div className="w-1 h-2 bg-[var(--color-neon-blue)] rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
