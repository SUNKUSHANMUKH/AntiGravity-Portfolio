"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github } from "lucide-react";

export default function GitHubActivity() {
  // Generate a mock commit graph (52 weeks x 7 days)
  const cols = 52;
  const rows = 7;

  const [mockData, setMockData] = useState<Array<{col: number, row: number, commits: number}>>(() => {
    const data = [];
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        data.push({ col: c, row: r, commits: 0 });
      }
    }
    return data;
  });
  
  useEffect(() => {
    // Randomize on client side to avoid hydration mismatch, but height is already correct!
    setMockData(prev => prev.map(cell => {
      const isCommit = Math.random() > 0.4;
      const commitCount = isCommit ? Math.floor(Math.random() * 4) + 1 : 0;
      return { ...cell, commits: commitCount };
    }));
  }, []);

  const getColor = (commits: number) => {
    if (commits === 0) return "bg-neutral-900 border-neutral-800";
    if (commits === 1) return "bg-[#0e4429] border-[#0e4429]";
    if (commits === 2) return "bg-[#006d32] border-[#006d32]";
    if (commits === 3) return "bg-[#26a641] border-[#26a641] shadow-[0_0_5px_#26a641]";
    return "bg-[#39d353] border-[#39d353] shadow-[0_0_10px_#39d353]"; // glowing green
  };

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10" id="github">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-10 flex items-center gap-4 border-b-2 border-neutral-800 pb-4"
      >
        <Github size={40} className="text-[var(--color-neon-green)]" />
        <div>
          <h2 className="text-3xl font-cyber uppercase text-white">GitHub_Matrix</h2>
          <p className="font-mono text-[var(--color-neon-blue)] text-sm">// COMMIT_LOG</p>
        </div>
      </motion.div>

      <div className="glass-panel p-6 border border-neutral-800 rounded-lg overflow-x-auto custom-scrollbar">
        <div 
          className="grid gap-1"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
            width: "max-content",
            minWidth: "100%"
          }}
        >
          {mockData.map((cell, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (cell.col * 0.01) + (cell.row * 0.01), duration: 0.2 }}
              whileHover={{ scale: 1.5, zIndex: 10, transition: { duration: 0.1 } }}
              className={`w-3 h-3 md:w-4 md:h-4 rounded-sm border ${getColor(cell.commits)}`}
              title={`${cell.commits} commits`}
            />
          ))}
        </div>
        
        <div className="mt-6 flex justify-between items-center text-xs font-mono text-neutral-500">
          <span>{`> 1,024 COMMITS THIS YEAR`}</span>
          <div className="flex items-center gap-2">
            <span>LESS</span>
            <div className="w-3 h-3 rounded-sm bg-neutral-900 border border-neutral-800" />
            <div className="w-3 h-3 rounded-sm bg-[#0e4429]" />
            <div className="w-3 h-3 rounded-sm bg-[#006d32]" />
            <div className="w-3 h-3 rounded-sm bg-[#26a641]" />
            <div className="w-3 h-3 rounded-sm bg-[#39d353] shadow-[0_0_5px_#39d353]" />
            <span>MORE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
