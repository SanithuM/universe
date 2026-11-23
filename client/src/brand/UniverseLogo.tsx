/**
 * UniVerse brand mark: a single-stroke "U" whose right stem stops short,
 * with the four-point star (carried over from the original logo) taking its place.
 * Geometry is drawn on a 64-unit grid; see LogoShowcase for construction notes.
 */
export const brand = {
  blue: "#5468FF",
  lavender: "#D7D9FF",
  night: "#14163A",
};

const U_PATH = "M18 18V35a14 14 0 0 0 28 0v-1.5";
const STAR_PATH = "M46 8q1.6 6.4 8 8q-6.4 1.6-8 8q-1.6-6.4-8-8q6.4-1.6 8-8Z";

/** Glyph only, no container. Inherits `color`. */
export function UniverseGlyph({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="12 6 44 50" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path d={U_PATH} fill="none" stroke="currentColor" strokeWidth="8.5" strokeLinecap="round" />
      <path d={STAR_PATH} fill="currentColor" />
    </svg>
  );
}

/** App-icon version: glyph inside a rounded square. */
export function UniverseIcon({
  className = "",
  bg = brand.blue,
  fg = "#fff",
  title,
}: {
  className?: string;
  bg?: string;
  fg?: string;
  title?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <rect width="64" height="64" rx="16" fill={bg} />
      <path d={U_PATH} fill="none" stroke={fg} strokeWidth="8.5" strokeLinecap="round" />
      <path d={STAR_PATH} fill={fg} />
    </svg>
  );
}

/** Horizontal lockup: icon + Manrope wordmark. */
export function UniverseLogo({
  size = 28,
  tone = "brand",
  className = "",
}: {
  size?: number;
  tone?: "brand" | "ink" | "white";
  className?: string;
}) {
  const iconBg = tone === "white" ? "#fff" : tone === "ink" ? brand.night : brand.blue;
  const iconFg = tone === "white" ? brand.night : "#fff";
  const text = tone === "white" ? "#fff" : brand.night;
  return (
    <span className={`inline-flex items-center ${className}`} style={{ gap: size * 0.32 }}>
      <span className="block shrink-0" style={{ width: size, height: size }}>
        <UniverseIcon bg={iconBg} fg={iconFg} className="block size-full" />
      </span>
      <span
        className="font-manrope font-extrabold leading-none"
        style={{ fontSize: size * 0.68, letterSpacing: "-0.035em", color: text }}
      >
        UniVerse
      </span>
    </span>
  );
}
