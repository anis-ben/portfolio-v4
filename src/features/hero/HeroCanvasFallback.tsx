/**
 * Instant lightweight CSS/SVG fallback poster rendered during 3D hydration,
 * under WebGL errors, or while off-screen.
 */
export function HeroCanvasFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex size-full items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[#0B0B11]"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 38% 32%, rgba(192,132,252,0.38) 0%, rgba(124,58,237,0.22) 34%, rgba(56,189,248,0.12) 60%, rgba(7,7,9,0.96) 100%)",
        }}
      />
      <svg
        viewBox="0 0 240 240"
        className="relative z-10 size-4/5 text-white/25"
        fill="none"
      >
        <circle cx="120" cy="120" r="88" stroke="currentColor" strokeWidth="1" />
        <ellipse
          cx="120"
          cy="120"
          rx="98"
          ry="34"
          transform="rotate(-24 120 120)"
          stroke="url(#heroOrbRing)"
          strokeWidth="1.5"
        />
        <ellipse
          cx="120"
          cy="120"
          rx="76"
          ry="24"
          transform="rotate(32 120 120)"
          stroke="rgba(56,189,248,0.45)"
          strokeWidth="1"
        />
        <circle
          cx="120"
          cy="120"
          r="42"
          fill="url(#heroCoreGlow)"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1"
        />
        <defs>
          <linearGradient id="heroOrbRing" x1="20" y1="60" x2="220" y2="180">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#C084FC" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.25" />
          </linearGradient>
          <radialGradient id="heroCoreGlow" cx="0.35" cy="0.32" r="0.7">
            <stop offset="0%" stopColor="#F5F3FF" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#7C3AED" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#070709" stopOpacity="0.95" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}
