import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { APP_URL } from "@/lib/config";
import { Logo } from "./Logo";

export const NAV_LINKS = [
  { label: "Platform", to: "/platform" },
  { label: "Buy USDT", to: "/buy-usdt" },
  { label: "Sell USDT", to: "/sell-usdt" },
  { label: "Learn", to: "/learn" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function ThemeToggle({ onToggle }: { onToggle: () => void }) {
  // Icons are switched with the .dark class, so the pre-rendered HTML is always correct.
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Switch between light and dark theme"
      className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <Moon size={16} aria-hidden="true" className="dark:hidden" />
      <Sun size={16} aria-hidden="true" className="hidden dark:block" />
    </button>
  );
}

/**
 * Site navigation. Transparent at the top of the page; after a short scroll it gains a
 * translucent background, a light blur and a hairline border. Mobile uses a compact
 * disclosure menu (Escape closes it and returns focus to the toggle).
 */
export function Nav() {
  const { toggle } = useTheme();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-medium transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:origin-left after:bg-primary after:transition-transform after:duration-200 ${
      isActive
        ? "text-foreground after:scale-x-100"
        : "text-muted-foreground after:scale-x-0"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid
          ? "border-border bg-background/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:h-[4.5rem]">
        <Link
          to="/"
          aria-label="Exomaze home"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <Logo tone="brand" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle onToggle={toggle} />
          {APP_URL && (
            <a
              href={APP_URL}
              className="hidden h-10 items-center rounded-full bg-primary-strong px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-strong-hover sm:inline-flex"
            >
              Open app
            </a>
          )}
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {open ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-border bg-background lg:hidden"
      >
        <nav
          aria-label="Mobile"
          className="mx-auto max-w-[1360px] px-5 pb-6 pt-2 sm:px-8"
        >
          <ul>
            {NAV_LINKS.map((l) => (
              <li
                key={l.to}
                className="border-b border-border/70 last:border-b-0"
              >
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `flex min-h-14 items-center justify-between font-display text-lg ${isActive ? "text-primary-text" : "text-foreground"}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
