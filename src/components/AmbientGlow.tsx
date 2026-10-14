export default function AmbientGlow() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Primary Indigo Glow Orb */}
      <div 
        className="absolute -top-[15%] left-[20%] w-[550px] h-[550px] rounded-full bg-indigo-600/[0.12] blur-[140px] animate-pulse-slow" 
      />
      
      {/* Secondary Emerald Glow Orb */}
      <div 
        className="absolute top-[45%] -right-[10%] w-[500px] h-[500px] rounded-full bg-emerald-500/[0.08] blur-[150px] animate-pulse-slow" 
        style={{ animationDelay: "3s" }}
      />
      
      {/* Deep Violet Cosmic Anchor */}
      <div 
        className="absolute bottom-[5%] left-[5%] w-[600px] h-[600px] rounded-full bg-violet-900/[0.1] blur-[160px]" 
      />

      {/* Subtle Central Cosmic Horizon Glow */}
      <div 
        className="absolute top-[80%] right-[30%] w-[400px] h-[400px] rounded-full bg-emerald-600/[0.06] blur-[130px]" 
      />

      {/* Noise / Starlight overlay */}
      <div className="absolute inset-0 bg-cosmic-grid opacity-60" />
    </div>
  );
}
