/**
 * Exomaze wordmark — the complete logo. Text only: no symbol, icon or container.
 *
 * Typography: Space Grotesk 700 (the site's display face), tight tracking (-0.04em) so the
 * seven letters read as one shape at small sizes. By default it is near-black on light
 * surfaces and near-white on dark ones. The "brand" tone (navbar) uses the accent text green
 * (#1D7A50 light / #62CF9C dark, both AA); never the fill green #2E9E6B, which is 3.4:1 on
 * white and too light for a small wordmark.
 * Clear space: at least the height of the "x" on every side. Minimum size: 16px.
 */
const SIZES = {
  sm: "text-base",
  md: "text-[1.375rem]",
  lg: "text-[2rem]",
} as const;

export function Logo({
  className = "",
  tone = "default",
  size = "md",
}: {
  className?: string;
  tone?: "default" | "inverse" | "brand";
  size?: keyof typeof SIZES;
}) {
  return (
    <span
      className={`inline-block font-display font-bold leading-none tracking-[-0.04em] ${SIZES[size]} ${
        tone === "inverse"
          ? "text-ink-foreground"
          : tone === "brand"
            ? "text-primary-text"
            : "text-foreground"
      } ${className}`}
    >
      Exomaze
    </span>
  );
}
