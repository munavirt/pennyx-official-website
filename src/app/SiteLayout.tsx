import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Nav } from "@/components/home/Nav";
import { Footer } from "@/components/home/Footer";
import { ScrollTrigger } from "@/hooks/use-gsap";
import { canonical, getMeta, OG_IMAGE } from "./seo";

/** Keeps <head> in step with client-side navigation (the pre-renderer writes the initial tags). */
function useDocumentMeta(pathname: string) {
  useEffect(() => {
    const meta = getMeta(pathname);
    document.title = meta.title;
    const set = (
      selector: string,
      attr: "name" | "property",
      key: string,
      value: string | null,
    ) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (value === null) {
        el?.remove();
        return;
      }
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };
    const url = meta.index ? canonical(meta.path) : null;
    set('meta[name="description"]', "name", "description", meta.description);
    set(
      'meta[name="robots"]',
      "name",
      "robots",
      meta.index ? "index, follow" : "noindex, follow",
    );
    set('meta[property="og:title"]', "property", "og:title", meta.title);
    set(
      'meta[property="og:description"]',
      "property",
      "og:description",
      meta.description,
    );
    set('meta[property="og:url"]', "property", "og:url", url);
    set('meta[property="og:image"]', "property", "og:image", OG_IMAGE);
    set('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
    set(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      meta.description,
    );
    let link = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (url) {
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = url;
    } else {
      link?.remove();
    }
  }, [pathname]);
}

/** New page: start at the top (or at the #hash target); recalculate scroll animations. */
function useScrollManagement(pathname: string, hash: string) {
  useEffect(() => {
    if ("scrollRestoration" in window.history)
      window.history.scrollRestoration = "manual";
  }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = hash
        ? document.getElementById(decodeURIComponent(hash.slice(1)))
        : null;
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
}

export function SiteLayout() {
  const { pathname, hash } = useLocation();
  useDocumentMeta(pathname);
  useScrollManagement(pathname, hash);

  return (
    <div className="flex min-h-svh flex-col overflow-x-clip bg-background text-foreground antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary-strong focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
