import { Layers, ArrowUpRight } from "lucide-react";

interface Venture {
  id: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  version: string;
  status: "ACTIVE" | "PROD" | "RESEARCH" | "LIVE";
  metrics: { label: string; value: string }[];
  tags: string[];
  theme: "indigo" | "emerald";
}

const ventures: Venture[] = [
  {
    id: "brain-os",
    name: "Brain OS",
    tagline: "Cognitive Architecture & Neural Synthesis",
    category: "OPERATING SUBSTRATE",
    description: "An augmented personal intelligence layer. Orchestrates multi-agent context synthesis, associative memory graphs, and high-bandwidth thought-to-execution pipelines.",
    version: "V2.4.8",
    status: "PROD",
    metrics: [
      { label: "Retrieval", value: "<8.2ms" },
      { label: "Graph Nodes", value: "240k+" },
      { label: "Co-pilot", value: "Autonomous" },
    ],
    tags: ["Neural Cache", "Agentic Swarm", "Vector Mesh", "Local-First"],
    theme: "indigo",
  },
  {
    id: "nest-of-picks",
    name: "Nest Of Picks",
    tagline: "Algorithmic Discovery & Quantitative Heuristics",
    category: "FINANCIAL INTELLIGENCE",
    description: "Quantitative filtering engine separating high-conviction market signals from pervasive entropy. Uses non-linear probabilistic modeling and automated alert vectors.",
    version: "V1.8.0",
    status: "LIVE",
    metrics: [
      { label: "Signal-to-Noise", value: "98.4%" },
      { label: "Tick Processing", value: "Sub-second" },
      { label: "Models", value: "Proprietary" },
    ],
    tags: ["Alpha Sourcing", "Heuristics", "Event Ingestion", "Risk Engines"],
    theme: "emerald",
  },
  {
    id: "sabios-interactive",
    name: "Sabios Interactive",
    tagline: "Surreal Digital Interfaces & High-Craft Systems",
    category: "DIGITAL ATELIER",
    description: "Architectural design studio crafting monolithic digital identities, high-craft user interfaces, and visceral web applications that demand immediate presence.",
    version: "STUDIO CORE",
    status: "ACTIVE",
    metrics: [
      { label: "Frame Budget", value: "60 FPS Fixed" },
      { label: "Aesthetics", value: "Monolithic" },
      { label: "Craft", value: "Uncompromising" },
    ],
    tags: ["Design Systems", "Web Performance", "Surrealism", "Typography"],
    theme: "indigo",
  },
  {
    id: "autonomous-ai-labs",
    name: "Autonomous AI Labs",
    tagline: "Synthetic Agents & Self-Evolving Pipelines",
    category: "CYBERNETIC R&D",
    description: "Experimental laboratory dedicated to recursive code generation, closed-loop verification agent swarms, and synthetic reasoning networks that operate without human bottleneck.",
    version: "V3.1-EXP",
    status: "RESEARCH",
    metrics: [
      { label: "Autonomy Level", value: "Tier 4" },
      { label: "Validation", value: "Formal Verification" },
      { label: "Loop Speed", value: "Continuous" },
    ],
    tags: ["Agent Swarms", "Self-Healing", "Formal Logic", "Synthetic Data"],
    theme: "emerald",
  },
];

export default function Conglomerate() {
  return (
    <section id="conglomerate" className="relative py-28 px-6 max-w-7xl mx-auto z-10 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono tracking-[0.25em] text-indigo-400 uppercase mb-3">
            <Layers size={14} />
            <span>{"01 // THE HOLDING STRUCTURE"}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-white uppercase text-glow">
            House of Sabastin
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-xs sm:text-sm font-mono text-zinc-400 max-w-md">
          A four-pillar conglomerate operating at the intersection of cognitive software, quantitative intelligence, and sovereign design.
        </p>
      </div>

      {/* 4 Frosted Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {ventures.map((venture) => {
          const isEmerald = venture.theme === "emerald";
          return (
            <div
              key={venture.id}
              className={`group relative rounded-xl p-8 backdrop-blur-md transition-all duration-300 flex flex-col justify-between ${
                isEmerald 
                  ? "glass-monolith glass-monolith-emerald hover:border-emerald-500/40" 
                  : "glass-monolith hover:border-indigo-500/40"
              }`}
            >
              {/* Corner Ambient Glow on Card Hover */}
              <div 
                className={`absolute top-0 right-0 w-36 h-36 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${
                  isEmerald ? "bg-emerald-400" : "bg-indigo-500"
                }`} 
              />

              {/* Top Header of Card */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-mono tracking-[0.2em] px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.08] text-zinc-400">
                    {venture.category}
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    <span 
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border tracking-widest ${
                        isEmerald
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                          : "bg-indigo-500/10 border-indigo-500/30 text-indigo-300"
                      }`}
                    >
                      {venture.status} • {venture.version}
                    </span>
                  </div>
                </div>

                {/* Venture Title */}
                <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-white group-hover:text-glow transition-all duration-200">
                  {venture.name}
                </h3>
                
                <p className="text-xs font-mono text-zinc-400 mt-1 mb-4 tracking-wide">
                  {venture.tagline}
                </p>

                <p className="text-sm font-sans text-zinc-300 leading-relaxed font-light mb-6">
                  {venture.description}
                </p>
              </div>

              {/* Bottom Metrics and Tags */}
              <div className="pt-6 border-t border-white/[0.06] mt-4 space-y-5">
                {/* Metrics Matrix */}
                <div className="grid grid-cols-3 gap-2 bg-black/40 rounded-lg p-3 border border-white/[0.04]">
                  {venture.metrics.map((m, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">{m.label}</span>
                      <span className="text-xs font-mono text-white font-medium mt-0.5">{m.value}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {venture.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.02] border border-white/[0.05] text-zinc-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Interactive Action Link */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-[11px] font-mono text-zinc-400 group-hover:text-zinc-200 transition-colors">
                    ARCHITECTURE SPECIFICATION
                  </span>
                  <div className={`p-1.5 rounded-full border border-white/10 group-hover:border-white/30 text-zinc-400 group-hover:text-white transition-all ${
                    isEmerald ? "group-hover:bg-emerald-500/10 group-hover:text-emerald-300" : "group-hover:bg-indigo-500/10 group-hover:text-indigo-300"
                  }`}>
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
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
