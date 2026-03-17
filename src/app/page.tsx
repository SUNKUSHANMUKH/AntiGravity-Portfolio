import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import DevOpsTimeline from "@/components/sections/DevOpsTimeline";
import GitHubActivity from "@/components/sections/GitHubActivity";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between overflow-x-hidden pt-10 pb-20">
      <Hero />
      <span className="h-24 w-px bg-gradient-to-b from-[var(--color-neon-blue)] to-transparent opacity-50 my-12" />
      <About />
      <span className="h-24 w-px bg-gradient-to-b from-[var(--color-neon-purple)] to-transparent opacity-50 my-12" />
      <Skills />
      <span className="h-24 w-px bg-gradient-to-b from-[var(--color-neon-green)] to-transparent opacity-50 my-12" />
      <Projects />
      <span className="h-24 w-px bg-gradient-to-b from-[var(--color-neon-blue)] to-transparent opacity-50 my-12" />
      <DevOpsTimeline />
      <span className="h-24 w-px bg-gradient-to-b from-[var(--color-neon-purple)] to-transparent opacity-50 my-12" />
      <GitHubActivity />
      <span className="h-24 w-px bg-gradient-to-b from-[var(--color-neon-green)] to-transparent opacity-50 my-12" />
      <Contact />
      
      <footer className="w-full text-center mt-24 py-8 border-t border-[var(--color-neon-blue)] glass-panel bg-black/60">
        <p className="font-mono text-[var(--color-neon-blue)] text-sm uppercase tracking-widest">
          SYSTEM_TERM :: SUNKU_GIRIDHAR_SHANMUKH © {new Date().getFullYear()}
        </p>
      </footer>
    </main>
  );
}
