"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 3000);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-24 px-6 md:px-12 max-w-5xl mx-auto relative z-10" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-cyber neon-text-blue uppercase mb-4">
          Establish_Connection
        </h2>
        <p className="font-mono text-[var(--color-neon-purple)]">
          // AWAITING SECURE TRANSMISSION
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="relative group">
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full bg-neutral-900 border-b-2 border-neutral-700 text-white font-mono p-4 outline-none focus:border-[var(--color-neon-blue)] transition-colors peer placeholder-transparent"
                placeholder="Name"
              />
              <label className="absolute left-4 top-4 text-neutral-500 font-mono text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[var(--color-neon-blue)] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-[var(--color-neon-blue)]">
                NAME_ID
              </label>
            </div>

            <div className="relative group">
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full bg-neutral-900 border-b-2 border-neutral-700 text-white font-mono p-4 outline-none focus:border-[var(--color-neon-purple)] transition-colors peer placeholder-transparent"
                placeholder="Email"
              />
              <label className="absolute left-4 top-4 text-neutral-500 font-mono text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[var(--color-neon-purple)] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-[var(--color-neon-purple)]">
                RETURN_ADDRESS (Email)
              </label>
            </div>

            <div className="relative group">
              <textarea
                required
                rows={5}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full bg-neutral-900 border-b-2 border-neutral-700 text-white font-mono p-4 outline-none focus:border-[var(--color-neon-green)] transition-colors peer placeholder-transparent resize-none custom-scrollbar"
                placeholder="Message"
              />
              <label className="absolute left-4 top-4 text-neutral-500 font-mono text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[var(--color-neon-green)] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-[var(--color-neon-green)]">
                PAYLOAD (Message)
              </label>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-4 p-4 flex items-center justify-center gap-3 bg-neutral-900 border-2 border-[var(--color-neon-blue)] text-[var(--color-neon-blue)] font-cyber uppercase tracking-widest hover:bg-[var(--color-neon-blue)] hover:text-black transition-colors rounded shadow-[0_0_10px_var(--color-neon-blue)_inset]"
            >
              {isSent ? "TRANSMITTED" : "SEND_PACKET"}
              <Send size={20} className={isSent ? "animate-ping" : ""} />
            </motion.button>
          </form>
        </motion.div>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center gap-8 pl-0 lg:pl-12 border-l-0 lg:border-l border-neutral-800"
        >
          {[
            { icon: Github, label: "GitHub", href: "https://github.com/SUNKUSHANMUKH", color: "blue", text: "@SUNKUSHANMUKH" },
            { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/sunku-giridhar-shanmukh-67514324a/", color: "purple", text: "in/sunku-giridhar-shanmukh" },
            { icon: Mail, label: "Email", href: "mailto:sunkushanmukh@gmail.com", color: "green", text: "sunkushanmukh@gmail.com" },
          ].map((link, idx) => (
            <motion.a
              key={idx}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-6 group"
              whileHover={{ x: 10 }}
            >
              <div className={`p-4 bg-neutral-900 border border-neutral-700 rounded-lg group-hover:border-[var(--color-neon-${link.color})] group-hover:shadow-[0_0_15px_var(--color-neon-${link.color})] transition-all duration-300`}>
                <link.icon className={`text-neutral-500 group-hover:text-[var(--color-neon-${link.color})]`} size={32} />
              </div>
              <div>
                <h4 className={`font-cyber text-xl uppercase text-neutral-300 group-hover:text-[var(--color-neon-${link.color})] transition-colors`}>
                  {link.label}
                </h4>
                <p className="font-mono text-sm text-neutral-500 mt-1">{link.text}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
