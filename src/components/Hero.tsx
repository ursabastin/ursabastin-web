import { ArrowDown, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center items-center px-6 pt-12 pb-24 text-center z-10">
      {/* Monolithic Sigil / Watermark in Background */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none font-serif text-[22vw] text-white/[0.015] font-black tracking-widest leading-none z-0"
        aria-hidden="true"
      >
        URSA
      </div>

      {/* Top Status & Node Telemetry Capsule */}
      <div className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full glass-monolith mb-8 text-[11px] font-mono tracking-widest text-zinc-300">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="text-zinc-400">NODE 01:</span>
        <span className="text-emerald-400 font-semibold">SOVEREIGN STATE ACTIVE</span>
        <span className="text-zinc-600">|</span>
        <span className="text-zinc-400 hidden sm:inline">EPOCH 2026.04</span>
      </div>

      {/* Main Monolithic Headline */}
      <div className="relative max-w-5xl mx-auto space-y-4">
        <p className="text-xs sm:text-sm font-mono tracking-[0.35em] text-indigo-300/80 uppercase">
          Autonomous Systems Architect & Sovereign Operator
        </p>

        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-[0.12em] text-white uppercase text-glow leading-none">
          URSA<span className="text-indigo-400/90">BASTIN</span>
        </h1>

        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent mx-auto my-6" />

        {/* Thesis Statement */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-zinc-300 font-light leading-relaxed font-sans px-4">
          Architecting high-leverage cognitive substrates, sovereign intelligence networks, and monolithic web systems. Bridging algorithmic determinism with emergent cybernetics.
        </p>
      </div>

      {/* Primary Action Buttons */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs font-mono tracking-wider">
        <a
          href="#conglomerate"
          className="group relative px-7 py-3.5 rounded bg-white/[0.05] border border-white/20 hover:border-indigo-400/70 hover:bg-indigo-600/[0.15] text-white font-medium transition-all duration-300 shadow-monolith flex items-center space-x-2"
        >
          <span>EXPLORE CONGLOMERATE</span>
          <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
        </a>

        <a
          href="#arsenal"
          className="px-7 py-3.5 rounded bg-transparent border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-500/[0.07] text-zinc-300 hover:text-emerald-300 transition-all duration-300 flex items-center space-x-2"
        >
          <Terminal size={14} />
          <span>INSPECT ARSENAL</span>
        </a>
      </div>

      {/* System Telemetry Specs Strip */}
      <div className="mt-16 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-3 text-left font-mono text-[11px] text-zinc-400">
        <div className="p-3.5 rounded glass-monolith flex flex-col justify-between border-white/[0.06]">
          <span className="text-zinc-400 uppercase tracking-widest text-[10px]">SUBSTRATE</span>
          <span className="text-white font-semibold mt-1">NEXT.JS 14 / EDGELIGHT</span>
        </div>
        <div className="p-3.5 rounded glass-monolith flex flex-col justify-between border-white/[0.06]">
          <span className="text-zinc-400 uppercase tracking-widest text-[10px]">LATENCY</span>
          <span className="text-emerald-400 font-semibold mt-1">0.12ms DETERMINISTIC</span>
        </div>
        <div className="p-3.5 rounded glass-monolith flex flex-col justify-between border-white/[0.06]">
          <span className="text-zinc-400 uppercase tracking-widest text-[10px]">CONGLOMERATE</span>
          <span className="text-indigo-300 font-semibold mt-1">HOUSE OF SABASTIN</span>
        </div>
        <div className="p-3.5 rounded glass-monolith flex flex-col justify-between border-white/[0.06]">
          <span className="text-zinc-400 uppercase tracking-widest text-[10px]">SOVEREIGNTY</span>
          <span className="text-zinc-200 font-semibold mt-1">AIR-GAPPED & DEPLOYED</span>
        </div>
      </div>
    </section>
  );
}
