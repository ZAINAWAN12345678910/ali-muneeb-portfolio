export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle grid layer */}
      <div className="bg-seo-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]" />

      {/* Ambient radial orbs */}
      <div className="absolute -top-40 left-[-10%] h-[420px] w-[420px] rounded-full bg-blue-600/12 blur-[140px]" />
      <div className="absolute top-[18%] right-[-8%] h-[460px] w-[460px] rounded-full bg-cyan-500/10 blur-[150px]" />
      <div className="absolute bottom-[10%] left-[18%] h-[380px] w-[380px] rounded-full bg-emerald-500/8 blur-[150px]" />
    </div>
  );
}
