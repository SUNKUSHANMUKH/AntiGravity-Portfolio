"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2500; // 2.5 seconds boot
    const intervalTime = 50;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setProgress(Math.floor((currentStep / steps) * 100));
      
      if (currentStep >= steps) {
        clearInterval(interval);
        setTimeout(() => setLoading(false), 300); // Small pause at 100%
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center max-w-md w-full px-6">
            <h1 className="text-4xl md:text-6xl font-cyber mb-8 text-neutral-800 animate-pulse">
              SYS::INIT
            </h1>
            
            <div className="w-full h-2 bg-neutral-900 border border-neutral-800 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-[var(--color-neon-green)] shadow-[0_0_10px_var(--color-neon-green)]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear", duration: 0.1 }}
              />
            </div>
            
            <div className="flex justify-between w-full mt-2 font-mono text-sm text-[var(--color-neon-green)]">
              <span>LOADING KERNEL...</span>
              <span>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
