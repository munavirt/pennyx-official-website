import type { ReactNode } from "react";

/** Eyebrow + heading + optional lead. One heading style for every section. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  as: Heading = "h2",
  align = "left",
  className = "",
  tone = "default",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  as?: "h1" | "h2";
  align?: "left" | "center";
  className?: string;
  tone?: "default" | "inverse";
}) {
  const inverse = tone === "inverse";
  return (
    <div
      data-reveal-group
      className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <p
          data-reveal
          className={`type-eyebrow mb-4 ${inverse ? "text-primary" : "text-primary-text"}`}
        >
          {eyebrow}
        </p>
      )}
      <Heading
        data-reveal
        className={`${Heading === "h1" ? "type-h1" : "type-h2"} text-balance ${inverse ? "text-ink-foreground" : "text-foreground"}`}
      >
        {title}
      </Heading>
      {lead && (
        <p
          data-reveal
          className={`type-lead mt-5 text-pretty ${inverse ? "text-ink-muted" : "text-muted-foreground"}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
