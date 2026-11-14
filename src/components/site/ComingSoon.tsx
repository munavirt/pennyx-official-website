/** Availability marker. Used sparingly: once per product mention, never as decoration. */
export function ComingSoon({
  label = "Coming soon",
  tone = "default",
  className = "",
}: {
  label?: string;
  tone?: "default" | "inverse";
  className?: string;
}) {
  const colours =
    tone === "inverse"
      ? "border-ink-border text-ink-foreground"
      : "border-primary/40 bg-accent-soft text-primary-text";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${colours} ${className}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
      {label}
    </span>
  );
}
