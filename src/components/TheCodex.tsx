import { BookOpen } from "lucide-react";

interface Principle {
  numeral: string;
  canon: string;
  title: string;
  subheading: string;
  statement: string;
  axiom: string;
  spec: string;
  themeColor: "indigo" | "emerald";
}

const principles: Principle[] = [
  {
    numeral: "I",
    canon: "CANON // 01",
    title: "Asymmetric Autonomy & Digital Sovereignty",
    subheading: "LOCAL-FIRST COMPUTATION & PRIVATE RUNTIMES",
    statement: "True sovereignty requires local-first, deterministic execution. We reject cognitive dependence on fragile, rented centralized APIs. We build self-contained agentic substrates, manage our cryptographic keys in air-gapped enclaves, and enforce absolute runtime independence.",
    axiom: "Control of the substrate is control of thought. He who leases his infrastructure leases his destiny.",
    spec: "HASH: 0x9F4C...SOVEREIGN_NODE",
    themeColor: "indigo",
  },
  {
    numeral: "II",
    canon: "CANON // 02",
    title: "Deterministic Substrates & Cognitive Amplification",
    subheading: "RIGID FORMAL ARCHITECTURE OVER STOCHASTIC GUESSWORK",
    statement: "Neural intelligence without rigorous formal verification cascades into chaotic entropy. Our systems interlock non-deterministic language models with strict, verifiable compilers. Emergence is directed by deterministic rails that guarantee mathematical precision.",
    axiom: "Heuristics generate hypotheses; formal determinism delivers unyielding reality.",
    spec: "HASH: 0x481E...VERIFIABLE_LOGIC",
    themeColor: "emerald",
  },
  {
    numeral: "III",
    canon: "CANON // 03",
    title: "Architectural Brutalism & Enduring Form",
    subheading: "ZERO-BLOAT PERFORMANCE AS A MORAL IMPERATIVE",
    statement: "Ephemeral design fads rot; monolithic structures endure. We eradicate sluggish web frameworks, tracking bloat, and decorative trivia. Software must feel like carved obsidian—instantaneous, structurally honest, and possessing quiet, immovable gravitas.",
    axiom: "Simplicity is not the absence of features; it is the presence of immutable conviction.",
    spec: "HASH: 0x2A7B...ZERO_LATENCY",
    themeColor: "indigo",
  },
];

export default function TheCodex() {
  return (
    <section id="codex" className="relative py-28 px-6 max-w-7xl mx-auto z-10 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono tracking-[0.25em] text-emerald-400 uppercase mb-3">
            <BookOpen size={14} />
            <span>{"02 // PHILOSOPHICAL FOUNDATIONS"}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-white uppercase text-glow">
            The Codex
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-xs sm:text-sm font-mono text-zinc-400 max-w-md">
          Three non-negotiable architectural tenets governing every system, algorithm, and organization incubated under URSABASTIN.
        </p>
      </div>

      {/* Principles Stack */}
      <div className="space-y-8">
        {principles.map((item) => {
          const isEmerald = item.themeColor === "emerald";
          return (
            <div
              key={item.numeral}
              className={`relative rounded-xl p-8 md:p-10 backdrop-blur-md transition-all duration-300 border ${
                isEmerald 
                  ? "glass-monolith glass-monolith-emerald border-white/[0.08] hover:border-emerald-500/40" 
                  : "glass-monolith border-white/[0.08] hover:border-indigo-500/40"
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Large Roman Monolith Numeral */}
                <div className="lg:col-span-2 flex flex-col justify-between">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-400">
                      {item.canon}
                    </span>
                  </div>
                  <div className="font-serif text-6xl md:text-7xl font-bold text-white/20 select-none">
                    {item.numeral}
                  </div>
                  <div className="mt-4 hidden lg:block text-[10px] font-mono text-zinc-400 tracking-wider">
                    {item.spec}
                  </div>
                </div>

                {/* Principle Core Content */}
                <div className="lg:col-span-10 space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono tracking-widest text-indigo-400 block uppercase">
                      {item.subheading}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-wide">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-300 font-sans font-light leading-relaxed">
                    {item.statement}
                  </p>

                  {/* Axiom Blockquote */}
                  <div className="mt-5 p-4 rounded-lg bg-black/50 border-l-2 border-indigo-400/80 font-mono text-xs text-zinc-300 italic tracking-wide">
                    &ldquo;{item.axiom}&rdquo;
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
