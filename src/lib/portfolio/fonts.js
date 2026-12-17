// next/font self-hosts the fonts under hashed family names and exposes them as
// CSS variables. Canvas text (3D labels, medal, track decals) needs the real
// family name, so read it from the variable at draw time.
const FALLBACK = {
  display: '"Big Shoulders Display", Impact, sans-serif',
  mono: '"JetBrains Mono", monospace',
};

export function fontStack(kind) {
  if (typeof document === 'undefined') return FALLBACK[kind];
  const v = getComputedStyle(document.documentElement).getPropertyValue(`--font-${kind}`).trim();
  return v || FALLBACK[kind];
}
