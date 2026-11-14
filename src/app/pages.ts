import { lazy, type ComponentType } from "react";

/**
 * Route-level code splitting. Each loader is also used before hydration (main.tsx) so the
 * pre-rendered page hydrates without a loading flash.
 */
type Loader = () => Promise<{ default: ComponentType }>;

const loaders = {
  buy: () => import("@/pages/BuyUsdt"),
  sell: () => import("@/pages/SellUsdt"),
  platform: () => import("@/pages/Platform"),
  networks: () => import("@/pages/Networks"),
  learn: () => import("@/pages/Learn"),
  guide: () => import("@/pages/Guide"),
  about: () => import("@/pages/About"),
  security: () => import("@/pages/Security"),
  contact: () => import("@/pages/Contact"),
  faq: () => import("@/pages/Faq"),
  legal: () => import("@/pages/Legal"),
  notFound: () => import("@/pages/NotFound"),
} satisfies Record<string, Loader>;

export const Pages = {
  BuyUsdt: lazy(loaders.buy),
  SellUsdt: lazy(loaders.sell),
  Platform: lazy(loaders.platform),
  Networks: lazy(loaders.networks),
  Learn: lazy(loaders.learn),
  Guide: lazy(loaders.guide),
  About: lazy(loaders.about),
  Security: lazy(loaders.security),
  Contact: lazy(loaders.contact),
  Faq: lazy(loaders.faq),
  Legal: lazy(loaders.legal),
  NotFound: lazy(loaders.notFound),
};

const STATIC: Record<string, Loader> = {
  "/buy-usdt": loaders.buy,
  "/sell-usdt": loaders.sell,
  "/platform": loaders.platform,
  "/networks": loaders.networks,
  "/learn": loaders.learn,
  "/about": loaders.about,
  "/security": loaders.security,
  "/contact": loaders.contact,
  "/faq": loaders.faq,
};

/** Loads the code for the page at `pathname` (the homepage is in the main bundle). */
export function preloadRoute(pathname: string): Promise<unknown> {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (path === "/") return Promise.resolve();
  const exact = STATIC[path];
  if (exact) return exact();
  if (path.startsWith("/learn/")) return loaders.guide();
  if (path.startsWith("/legal/")) return loaders.legal();
  return loaders.notFound();
}
