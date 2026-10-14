import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Conglomerate from "@/components/Conglomerate";
import TheCodex from "@/components/TheCodex";
import TechnicalArsenal from "@/components/TechnicalArsenal";
import Transmission from "@/components/Transmission";
import AmbientGlow from "@/components/AmbientGlow";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-obsidian text-zinc-200 overflow-x-hidden selection:bg-indigo-500/30 selection:text-white">
      {/* Background Ambient Cosmic Glow (Zero CPU/WebGL overhead) */}
      <AmbientGlow />

      {/* Navigation Header */}
      <Navigation />

      {/* Section 1: Hero */}
      <Hero />

      {/* Section 2: Conglomerate (House of Sabastin) */}
      <Conglomerate />

      {/* Section 3: The Codex (3 Philosophical Principles) */}
      <TheCodex />

      {/* Section 4: Technical Arsenal (Terminal View) */}
      <TechnicalArsenal />

      {/* Section 5: Transmission (Footer & Channels) */}
      <Transmission />
    </main>
  );
}
