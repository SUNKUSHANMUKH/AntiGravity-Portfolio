"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Server, Shield, Cloud, TerminalSquare } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: "2021-2025",
    title: "B.Tech in Electronics & CS",
    desc: "Sreenidhi Institute of Science and Technology. Solidified fundamentals in software and hardware.",
    icon: TerminalSquare,
    color: "neon-blue"
  },
  {
    year: "2024",
    title: "Full Stack Intern",
    desc: "Coursevita (3 Months). Built and updated responsive company websites using React, Node.js, and Express.js.",
    icon: Server,
    color: "neon-purple"
  },
  {
    year: "2024",
    title: "Hackathons & Projects",
    desc: "Developed IoT and AI solutions like Mittinrich and Fake Review detectors.",
    icon: Shield,
    color: "neon-green"
  },
  {
    year: "2025-Present",
    title: "DevOps Engineer",
    desc: "Miraki Technology. Managing CI/CD pipelines, AWS/GCP cloud infrastructure, Docker, and Kubernetes.",
    icon: Cloud,
    color: "neon-blue"
  }
];

export default function DevOpsTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run GSAP on client side when refs are ready
    if (!sectionRef.current || !containerRef.current) return;

    // Use a GSAP context for safe React cleanup
    const ctx = gsap.context(() => {
      // Amount to scroll horizontally
      const scrollAmount = containerRef.current!.scrollWidth - window.innerWidth;
      
      gsap.to(containerRef.current, {
        x: -scrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${scrollAmount}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="timeline" className="relative w-full bg-dark-bg text-white py-24">
      {/* 
        This wrapper is what GSAP pins. 
        It needs a defined height (h-screen) so the pin spacer calculates correctly.
      */}
      <div ref={sectionRef} className="h-screen w-full relative overflow-hidden">
        <div className="absolute top-24 left-10 md:left-24 z-20">
          <h2 className="text-3xl md:text-5xl font-cyber neon-text-purple border-b-2 border-[var(--color-neon-purple)] pb-2 pr-10 uppercase">
            Career_Log
          </h2>
          <p className="font-mono text-[var(--color-neon-blue)] mt-2">// SYSTEM_TIMELINE.exe</p>
        </div>

        <div ref={containerRef} className="flex h-full items-center w-[300vw] md:w-[200vw] px-[10vw]">
        {milestones.map((m, idx) => (
          <div key={idx} className="w-[80vw] md:w-[45vw] flex-shrink-0 px-8 relative">
            
            {/* The line connecting milestones */}
            {idx !== milestones.length - 1 && (
              <div className={`absolute top-1/2 left-[50%] w-full h-1 bg-[var(--color-${m.color})] opacity-30 transform -translate-y-1/2 z-0 shadow-[0_0_10px_var(--color-${m.color})]`} />
            )}

            <div className={`glass-panel border-2 border-[var(--color-${m.color})] rounded-lg p-8 relative z-10 transform transition-transform hover:-translate-y-4 shadow-[0_0_20px_var(--color-${m.color})_inset]`}>
              <div className={`absolute -top-6 -left-6 w-12 h-12 bg-black border-2 border-[var(--color-${m.color})] rounded-full flex items-center justify-center text-[var(--color-${m.color})]`}>
                <m.icon size={24} />
              </div>
              
              <h4 className="font-mono text-xl text-neutral-400 mb-2 mt-4">{m.year}</h4>
              <h3 className={`font-cyber text-3xl uppercase text-[var(--color-${m.color})] mb-4`}>{m.title}</h3>
              <p className="font-mono text-neutral-300 text-lg leading-relaxed">{m.desc}</p>
            </div>
            
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
