"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Activity, FileText, BookOpen, Baby, Cloud, TerminalSquare } from "lucide-react";

const projects = [
  {
    title: "DevOps CI/CD Pipeline",
    description: "End-to-end pipeline for Full Stack applications. Automates building and deployment using GitHub Actions, Docker, and AWS.",
    tech: ["GitHub Actions", "Docker", "AWS", "CI/CD"],
    icon: Activity,
    color: "neon-blue",
    github: "#",
    live: "#"
  },
  {
    title: "Microservices Video-to-Audio",
    description: "Python-based microservices system for media processing. Converts video files to audio securely.",
    tech: ["Python", "Microservices", "Docker", "AWS"],
    icon: FileText,
    color: "neon-purple",
    github: "#",
    live: "#"
  },
  {
    title: "AWS Event Pipeline",
    description: "Event-driven architecture utilizing AWS S3 to trigger SQS via CloudTrail for automated processing.",
    tech: ["AWS S3", "AWS SQS", "CloudTrail", "Event-Driven"],
    icon: Cloud,
    color: "neon-green",
    github: "#",
    live: "#"
  },
  {
    title: "Smart Compost (Mittinrich)",
    description: "Organic farming automation utilizing React, Node.js, MongoDB, and IoT Sensors.",
    tech: ["React", "Node.js", "MongoDB", "IoT Sensors"],
    icon: TerminalSquare,
    color: "neon-blue",
    github: "#",
    live: "#"
  }
];

export default function Projects() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10" id="projects">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16 inline-block"
      >
        <h2 className="text-3xl md:text-5xl font-cyber neon-text-green border-b-2 border-[var(--color-neon-green)] pb-2 pr-10 uppercase">
          Active_Missions
        </h2>
        <p className="font-mono text-[var(--color-neon-blue)] mt-2">// PROJECT_DEPLOYS.sh</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((proj, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -10 }}
            className={`glass-panel rounded-xl overflow-hidden border-t-2 border-[var(--color-${proj.color})] flex flex-col group relative`}
          >
            {/* Animated Glow on Hover */}
            <div className={`absolute inset-0 bg-gradient-to-br from-[var(--color-${proj.color})] to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`} />

            <div className="p-8 flex-grow relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-lg bg-neutral-900 shadow-[0_0_10px_var(--color-${proj.color})]`}>
                  <proj.icon className={`text-[var(--color-${proj.color})]`} size={32} />
                </div>
                
                <div className="flex gap-4">
                  <a href={proj.github} className="text-neutral-400 hover:text-[var(--color-neon-blue)] transition-colors">
                    <Github size={24} />
                  </a>
                  <a href={proj.live} className="text-neutral-400 hover:text-[var(--color-neon-green)] transition-colors">
                    <ExternalLink size={24} />
                  </a>
                </div>
              </div>

              <h3 className={`text-2xl font-cyber uppercase tracking-wide mb-3 text-[var(--color-${proj.color})] drop-shadow-[0_0_2px_var(--color-${proj.color})]`}>
                {proj.title}
              </h3>
              
              <p className="font-mono text-neutral-400 text-sm mb-6 leading-relaxed">
                {proj.description}
              </p>
            </div>

            <div className={`px-8 py-4 bg-black/60 border-t border-neutral-800 flex flex-wrap gap-3`}>
              {proj.tech.map((t, i) => (
                <span key={i} className="font-mono text-xs text-neutral-300 bg-neutral-900 px-2 py-1 rounded border border-neutral-700">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
