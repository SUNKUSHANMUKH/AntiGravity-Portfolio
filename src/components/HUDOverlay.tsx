"use client";

export default function HUDOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[9000] overflow-hidden mix-blend-screen opacity-40">
      {/* Corner Brackets */}
      <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-[var(--color-neon-blue)] opacity-50" />
      <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-[var(--color-neon-blue)] opacity-50" />
      <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-[var(--color-neon-blue)] opacity-50" />
      <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-[var(--color-neon-blue)] opacity-50" />
      
      {/* Subtle Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)] opacity-20" />
      
      {/* HUD Info Text */}
      <div className="absolute top-6 left-6 font-mono text-xs text-[var(--color-neon-blue)] flex flex-col gap-1 tracking-widest hidden md:flex">
        <span>SYS.V.1.0</span>
        <span>REC_ACTIVE</span>
      </div>
      
      <div className="absolute bottom-6 right-6 font-mono text-xs text-[var(--color-neon-blue)] tracking-widest hidden md:block">
        <span>LAT: 32ms</span>
      </div>
    </div>
  );
}
