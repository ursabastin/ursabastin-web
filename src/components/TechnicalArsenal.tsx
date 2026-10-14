"use client";

import { useState } from "react";
import { Terminal, Copy, Check } from "lucide-react";

interface TechCategory {
  id: string;
  command: string;
  title: string;
  description: string;
  items: {
    name: string;
    level: string;
    usage: string;
    metric: string;
  }[];
}

const categories: TechCategory[] = [
  {
    id: "substrates",
    command: "cat /sys/substrates.conf",
    title: "CORE SUBSTRATES & COMPILERS",
    description: "Low-overhead, memory-safe languages and runtime engines utilized for deterministic execution.",
    items: [
      { name: "Rust", level: "Primary", usage: "High-throughput engines & crypto primitives", metric: "Zero GC overhead" },
      { name: "TypeScript / Node", level: "Primary", usage: "Full-stack application pipelines & API glue", metric: "Strict mode invariant" },
      { name: "Go", level: "Secondary", usage: "Concurrent distributed micro-daemons", metric: "Lightweight goroutines" },
      { name: "WebAssembly (Wasm)", level: "Active", usage: "Client-side isolated compute sandbox", metric: "Near-native bytecode" },
      { name: "C / C++20", level: "Embedded", usage: "Hardware-level driver & memory-mapped I/O", metric: "Bare-metal control" },
    ],
  },
  {
    id: "neural",
    command: "inspect --agent-swarm --live",
    title: "NEURAL & AGENTIC ARCHITECTURES",
    description: "Local model inference, recursive prompt compilation, and autonomous swarm management.",
    items: [
      { name: "llama.cpp / Ollama", level: "Primary", usage: "Air-gapped quantized model inference", metric: "Metal & CUDA accelerated" },
      { name: "PyTorch", level: "Active", usage: "Custom neural weights & embedding evaluation", metric: "Float16 / INT4 kernels" },
      { name: "Vector Indices (Qdrant/Faiss)", level: "Production", usage: "Sub-millisecond associative semantic memory", metric: "HNSW Euclidean/Cosine" },
      { name: "Agentic Loop Orchestration", level: "Core", usage: "Multi-agent reflection and deterministic tool use", metric: "Autonomous self-correction" },
    ],
  },
  {
    id: "infrastructure",
    command: "uname -a && docker ps --format",
    title: "DISTRIBUTED & EDGE PLATFORMS",
    description: "Sub-50ms latency edge runtimes, immutable containers, and columnar storage engines.",
    items: [
      { name: "Next.js 14 App Router", level: "Production", usage: "Server-side rendering, streaming & edge caching", metric: "SSR / RSC optimization" },
      { name: "Cloudflare Workers / V8", level: "Edge", usage: "Global isolate execution at edge nodes", metric: "<15ms TTFB globally" },
      { name: "PostgreSQL / DuckDB", level: "Storage", usage: "Relational integrity + ultra-fast columnar OLAP", metric: "ACID + vectorized queries" },
      { name: "Tailwind CSS & Vanilla CSS", level: "Frontend", usage: "Zero-runtime bespoke styling & monolith design", metric: "Minimal bundle payload" },
      { name: "Linux / NixOS", level: "Host", usage: "Reproducible declarative system environments", metric: "Immutable state guarantees" },
    ],
  },
  {
    id: "security",
    command: "gpg --list-keys && openssl version",
    title: "CRYPTOGRAPHY & SOVEREIGN PROTOCOLS",
    description: "Cryptographic identity verification, encrypted wire transports, and privacy preservation.",
    items: [
      { name: "WireGuard VPN", level: "Network", usage: "Encrypted point-to-point mesh topology", metric: "Kernel-space routing" },
      { name: "GPG / PGP Hardware Enclaves", level: "Identity", usage: "YubiKey backed key derivation & code signing", metric: "RSA 4096 / Ed25519" },
      { name: "Zero-Knowledge Proofs", level: "Research", usage: "Privacy-preserving identity & state verification", metric: "zk-SNARK primitives" },
      { name: "TLS 1.3 / mTLS", level: "Transport", usage: "Bidirectional authentication across all daemons", metric: "Perfect forward secrecy" },
    ],
  },
];

export default function TechnicalArsenal() {
  const [activeTab, setActiveTab] = useState<string>("substrates");
  const [copied, setCopied] = useState<boolean>(false);

  const currentCategory = categories.find((c) => c.id === activeTab) || categories[0];

  const handleCopyCmd = () => {
    navigator.clipboard.writeText(currentCategory.command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="arsenal" className="relative py-28 px-6 max-w-7xl mx-auto z-10 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono tracking-[0.25em] text-indigo-400 uppercase mb-3">
            <Terminal size={14} />
            <span>{"03 // OPERATIONAL TOOLCHAIN"}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-white uppercase text-glow">
            Technical Arsenal
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-xs sm:text-sm font-mono text-zinc-400 max-w-md">
          Curated terminal readout of low-level substrates, agentic frameworks, and sovereign infrastructure.
        </p>
      </div>

      {/* Terminal Window Shell */}
      <div className="rounded-xl overflow-hidden glass-monolith border border-white/[0.12] shadow-2xl">
        {/* Terminal Chrome Title Bar */}
        <div className="bg-obsidian-950/90 px-4 py-3 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-600/50" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600/50" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600/50" />
            <span className="ml-3 font-mono text-xs text-zinc-400 tracking-wider hidden sm:inline">
              ursabastin@sovereign-node: ~ (zsh)
            </span>
          </div>

          <div className="flex items-center space-x-4 text-[11px] font-mono text-zinc-400">
            <span className="hidden md:inline">KERNEL: 6.9.1-SOVEREIGN</span>
            <span className="text-emerald-400">UPTIME: 99.98%</span>
          </div>
        </div>

        {/* Tab Selection Bar */}
        <div className="bg-black/60 px-4 py-2 border-b border-white/[0.06] flex flex-wrap gap-2 text-xs font-mono">
          {categories.map((cat) => {
            const isActive = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-3 py-1.5 rounded transition-all flex items-center space-x-2 ${
                  isActive
                    ? "bg-white/[0.1] text-white border border-white/20 shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]"
                }`}
              >
                <span className={isActive ? "text-indigo-400" : "text-zinc-500"}>$</span>
                <span>{cat.id.toUpperCase()}</span>
              </button>
            );
          })}
        </div>

        {/* Terminal Screen Body */}
        <div className="p-6 md:p-8 font-mono text-xs md:text-sm space-y-6 bg-obsidian-950/60">
          {/* Active Command Line Prompt */}
          <div className="flex items-center justify-between bg-black/40 p-3 rounded border border-white/[0.05]">
            <div className="flex items-center space-x-3 overflow-x-auto text-xs">
              <span className="text-emerald-400 font-semibold">ursabastin@node:~$</span>
              <span className="text-zinc-200 font-mono tracking-wider">{currentCategory.command}</span>
              <span className="inline-block w-2 h-4 bg-indigo-400 animate-pulse ml-1" />
            </div>

            <button
              onClick={handleCopyCmd}
              className="text-zinc-400 hover:text-white transition-colors p-1.5 rounded hover:bg-white/[0.05] flex items-center space-x-1 text-[11px]"
              title="Copy Command"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span className="hidden sm:inline">{copied ? "COPIED" : "COPY"}</span>
            </button>
          </div>

          {/* Category Info Header */}
          <div className="border-l-2 border-indigo-400/70 pl-4 py-1">
            <h4 className="text-white font-serif tracking-wider text-base sm:text-lg">
              {currentCategory.title}
            </h4>
            <p className="text-zinc-400 text-xs mt-1 font-sans font-light">
              {currentCategory.description}
            </p>
          </div>

          {/* Items Table / Grid */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] text-[10px] text-zinc-400 tracking-widest uppercase">
                  <th className="py-2.5 px-3">TECHNOLOGY</th>
                  <th className="py-2.5 px-3">TIER</th>
                  <th className="py-2.5 px-3">APPLICATION CONTEXT</th>
                  <th className="py-2.5 px-3 text-right">BENCHMARK / SPEC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.03]">
                {currentCategory.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="py-3 px-3 font-semibold text-white group-hover:text-indigo-300 transition-colors">
                      {item.name}
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                        {item.level}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-zinc-300 text-xs font-sans">
                      {item.usage}
                    </td>
                    <td className="py-3 px-3 text-right text-[11px] text-emerald-400 font-mono">
                      {item.metric}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bottom Diagnostic readout */}
          <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between text-[11px] text-zinc-400">
            <span>{"[DIAGNOSTICS: 0 ERRORS // 0 DEPRECATIONS // OPTIMIZED]"}</span>
            <span className="text-zinc-400">TOTAL ARSENAL STRENGTH: 20 NODES</span>
          </div>
        </div>
      </div>
    </section>
  );
}
