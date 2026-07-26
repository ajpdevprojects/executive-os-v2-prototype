import { initials, cn } from "@/lib/utils";

// 12 colors, not 6 — V2_SELF_REVIEW.md found the original 6-color palette
// produced 3 real collisions among 7 mock people (pigeonhole guarantee).
// Callers should also pass `seed` (a stable id) rather than relying on
// `name` alone wherever an id is in scope — two people can share a name,
// no two people share an id.
const palette = [
  "#7159ec", "#4b9bf0", "#3ec98a", "#e0a339", "#f0506e", "#22b8cf",
  "#c26fe0", "#5fb88a", "#e0796a", "#7a8cf0", "#d4a63e", "#4fb5c9",
];
function colorFor(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return palette[hash % palette.length];
}

export function Avatar({
  name,
  seed,
  size = 22,
  className,
}: {
  name: string;
  /** Stable identifier for color assignment — pass person.id when available. Falls back to name. */
  seed?: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn("inline-flex items-center justify-center rounded-full font-semibold text-white shrink-0", className)}
      style={{ width: size, height: size, background: colorFor(seed ?? name), fontSize: size * 0.4 }}
    >
      {initials(name)}
    </span>
  );
}
