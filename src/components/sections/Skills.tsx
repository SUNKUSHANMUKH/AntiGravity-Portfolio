"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "DevOps & Automation",
    color: "neon-blue",
    skills: ["Jenkins", "GitHub Actions", "Docker", "Kubernetes", "ArgoCD", "Terraform", "Ansible", "Linux"],
  },
  {
    title: "Cloud Infrastructure",
    color: "neon-purple",
    skills: ["AWS (EC2, S3, IAM, VPC, EKS)", "GCP", "Azure"],
  },
  {
    title: "Programming",
    color: "neon-green",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "C", "Shell Scripting"],
  },
  {
    title: "Frontend & UI Design",
    color: "neon-blue",
    skills: ["React", "Next.js", "Tailwind CSS", "Bootstrap", "HTML/CSS", "UI/UX", "Figma"],
  },
  {
    title: "Databases & Data",
    color: "neon-purple",
    skills: ["MongoDB", "SQL", "DBMS", "Power BI"],
  },
];

export default function Skills() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-6xl mx-auto relative z-10" id="skills">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16 inline-block"
      >
        <h2 className="text-3xl md:text-5xl font-cyber neon-text-blue border-b-2 border-[var(--color-neon-blue)] pb-2 pr-10 uppercase">
          Weapon_Inventory
        </h2>
        <p className="font-mono text-[var(--color-neon-purple)] mt-2">// TECHNICAL_SKILLS.json</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {skillCategories.map((cat, catIdx) => (
          <motion.div
            key={catIdx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: catIdx * 0.1 }}
            className={`glass-panel p-6 rounded-lg border-t-2 border-[var(--color-${cat.color})] relative overflow-hidden`}
          >
            <h3 className={`text-2xl font-cyber mb-6 uppercase text-[var(--color-${cat.color})] drop-shadow-[0_0_5px_var(--color-${cat.color})]`}>
              {cat.title}
            </h3>
            
            <div className="flex flex-wrap gap-4">
              {cat.skills.map((skill, skillIdx) => (
                <motion.div
                  key={skillIdx}
                  whileHover={{ 
                    scale: 1.1, 
                    boxShadow: `0 0 15px var(--color-${cat.color})`,
                    backgroundColor: `rgba(0,0,0,0.8)`
                  }}
                  className={`px-4 py-2 bg-neutral-900 border border-neutral-700 rounded text-sm font-mono text-neutral-300 transition-colors cursor-crosshair`}
                >
                  {skill}
                </motion.div>
              ))}
            </div>
            
            {/* Background Accent */}
            <div className={`absolute -bottom-10 -right-10 w-32 h-32 bg-[var(--color-${cat.color})] opacity-5 filter blur-3xl pointer-events-none`} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
