"use client";

import { motion } from "framer-motion";
import { Terminal, Server, Cpu } from "lucide-react";

export default function About() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-6xl mx-auto relative z-10" id="about">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16 inline-block"
      >
        <h2 className="text-3xl md:text-5xl font-cyber neon-text-purple border-b-2 border-[var(--color-neon-purple)] pb-2 pr-10 uppercase">
          Transmission_Logs
        </h2>
        <p className="font-mono text-[var(--color-neon-green)] mt-2">// ABOUT_ME.md</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-8 rounded-lg relative overflow-hidden neon-box-blue group"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-[var(--color-neon-blue)] opacity-10 filter blur-2xl group-hover:opacity-30 transition-opacity" />
          
          <p className="text-[17px] text-neutral-300 font-mono leading-relaxed mb-6">
            <span className="text-[var(--color-neon-blue)] font-bold">OVERRIDE ACCEPTED.</span> I am a DevOps Engineer and Full Stack Developer with comprehensive hands-on experience in designing, developing, automating, deploying, and maintaining scalable web applications and cloud-native systems. I possess strong expertise in CI/CD pipeline implementation using Jenkins and GitHub Actions.
          </p>
          <p className="text-[17px] text-neutral-300 font-mono leading-relaxed">
            My DevOps capabilities extend to GitOps practices using ArgoCD and Infrastructure as Code implementation with Terraform for provisioning AWS resources. Supported by a solid foundation in C, Python, Java, and JavaScript, I specialize in building responsive web interfaces using React on the frontend and Node.js/Express.js on the backend.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {[
            { icon: Terminal, title: "Full Stack Dev", desc: "Writing clean, scalable code for dynamic UIs.", color: "blue" },
            { icon: Server, title: "Cloud Architecture", desc: "Deploying and managing AWS infrastructure.", color: "purple" },
            { icon: Cpu, title: "Automation & CI/CD", desc: "Streamlining delivery pipelines efficiently.", color: "green" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              whileHover={{ scale: 1.02, x: 10 }}
              className={`glass-panel p-6 rounded-md border-l-4 flex items-center gap-6 cursor-pointer`}
              style={{
                borderLeftColor: `var(--color-neon-${item.color})`,
              }}
            >
              <div 
                className={`p-3 rounded-full bg-neutral-900 shadow-[0_0_15px_var(--color-neon-${item.color})] text-[var(--color-neon-${item.color})]`}
              >
                <item.icon size={28} />
              </div>
              <div>
                <h3 className={`text-xl font-cyber uppercase tracking-wider text-[var(--color-neon-${item.color})] drop-shadow-[0_0_3px_var(--color-neon-${item.color})]`}>
                  {item.title}
                </h3>
                <p className="font-mono text-neutral-400 text-sm mt-1">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
