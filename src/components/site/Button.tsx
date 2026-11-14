import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "secondary" | "text" | "inverse";

const BASE =
  "group inline-flex items-center justify-center gap-2 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]";

const VARIANTS: Record<Variant, string> = {
  primary:
    "h-12 rounded-full bg-primary-strong px-6 text-primary-foreground hover:bg-primary-strong-hover",
  secondary:
    "h-12 rounded-full border border-input bg-background px-6 text-foreground hover:border-foreground/40",
  text: "min-h-11 px-0.5 text-foreground underline decoration-primary decoration-[1.5px] underline-offset-[6px] hover:text-primary-text active:scale-100",
  inverse: "h-12 rounded-full bg-ink-foreground px-6 text-ink hover:bg-white",
};

export function buttonClass(variant: Variant = "primary", className = "") {
  return `${BASE} ${VARIANTS[variant]} ${className}`;
}

type Props = {
  to: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
};

/** Link styled as a button. Internal paths use the router; anything else is a plain anchor. */
export function ButtonLink({
  to,
  children,
  variant = "primary",
  arrow = true,
  className = "",
}: Props) {
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  );
  const cls = buttonClass(variant, className);
  if (to.startsWith("/") && !to.startsWith("//")) {
    return (
      <Link to={to} className={cls}>
        {content}
      </Link>
    );
  }
  return (
    <a href={to} className={cls}>
      {content}
    </a>
  );
}
