export function Logo({ light = true }: { light?: boolean }) {
  const ink = light ? "#f6f1e8" : "#090909";
  const accent = "#e2ff4d";

  return (
    <span className="inline-flex items-center gap-3">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <rect x="1" y="1" width="38" height="38" fill="none" stroke={ink} strokeWidth="1.5" />
        <path d="M10 28 V12 H22 C28 12 28 20 22 20 H10" fill="none" stroke={ink} strokeWidth="1.8" />
        <circle cx="28" cy="28" r="2.2" fill={accent} />
      </svg>
      <span className="leading-none" style={{ color: ink }}>
        <span className="block font-display text-lg tracking-tight">Designing Studio</span>
        <span className="mt-1 block text-[0.62rem] tracking-[0.28em] uppercase opacity-70">Interiors</span>
      </span>
    </span>
  );
}
