import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "@/App";
import { ScrollTrigger } from "@/hooks/use-gsap";
import { entranceDirection, entranceFrom } from "@/hooks/use-reveal";

class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.assign(globalThis, {
  IntersectionObserver: NoopObserver,
  ResizeObserver: NoopObserver,
});

const setMotion = (allowed: boolean) => {
  window.matchMedia = ((query: string) => ({
    matches: allowed
      ? !query.includes("reduce)") || query.includes("no-preference")
      : query.includes(": reduce"),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
};

describe("GSAP lifecycle", () => {
  it("creates scroll animations when motion is allowed and removes them all on unmount", async () => {
    setMotion(true);
    const { unmount } = render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );
    await screen.findByRole("heading", { level: 1 });
    expect(ScrollTrigger.getAll().length).toBeGreaterThan(0);
    unmount();
    expect(ScrollTrigger.getAll()).toHaveLength(0);
  });

  it("creates no scroll animations under reduced motion", async () => {
    setMotion(false);
    const { unmount } = render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );
    await screen.findByRole("heading", { level: 1 });
    expect(ScrollTrigger.getAll()).toHaveLength(0);
    unmount();
  });
});

describe("Directional entrances", () => {
  const box = (left: number, width: number, top = 0) =>
    ({
      left,
      right: left + width,
      width,
      top,
      bottom: top + 100,
      height: 100,
      x: left,
      y: top,
      toJSON: () => ({}),
    }) as DOMRect;

  const layout = (
    frameWidth: number,
    children: [number, number, number?][],
  ) => {
    const frame = document.createElement("div");
    frame.setAttribute("data-reveal-frame", "");
    frame.getBoundingClientRect = () => box(0, frameWidth);
    const row = document.createElement("div");
    frame.appendChild(row);
    const els = children.map(([left, width, top]) => {
      const el = document.createElement("div");
      el.getBoundingClientRect = () => box(left, width, top ?? 0);
      row.appendChild(el);
      return el;
    });
    return els;
  };

  it("sends left-column content in from the left and right-column content from the right", () => {
    const [left, right] = layout(1200, [
      [0, 500],
      [700, 500],
    ]);
    expect(entranceDirection(left!)).toBe("left");
    expect(entranceDirection(right!)).toBe("right");
  });

  it("raises full-width, centred and stacked content from below", () => {
    const [full] = layout(1200, [[0, 1200]]);
    const [centred] = layout(1200, [[400, 400]]);
    const [stackedA, stackedB] = layout(375, [
      [0, 375, 0],
      [0, 375, 200],
    ]);
    expect(entranceDirection(full!)).toBe("up");
    expect(entranceDirection(centred!)).toBe("up");
    expect(entranceDirection(stackedA!)).toBe("up");
    expect(entranceDirection(stackedB!)).toBe("up");
  });

  it("raises card rows of three or more together instead of fanning them out", () => {
    const cards = layout(1200, [
      [0, 380],
      [410, 380],
      [820, 380],
    ]);
    for (const c of cards) expect(entranceDirection(c)).toBe("up");
  });

  it("honours an explicit data-reveal-from override", () => {
    const [el] = layout(1200, [[0, 500]]);
    el!.setAttribute("data-reveal-from", "up");
    expect(entranceDirection(el!)).toBe("up");
  });

  it("uses transform and opacity only", () => {
    for (const d of ["left", "right", "up"] as const)
      expect(Object.keys(entranceFrom(d)).sort()).toEqual(
        d === "up" ? ["opacity", "y"] : ["opacity", "x"],
      );
  });

  it.each(["/", "/contact", "/learn/what-is-usdt", "/legal/terms", "/faq"])(
    "leaves %s fully visible under reduced motion",
    async (path) => {
      setMotion(false);
      const { container, unmount } = render(
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>,
      );
      await screen.findByRole("heading", { level: 1 }, { timeout: 4000 });
      const hidden = [
        ...container.querySelectorAll<HTMLElement>(
          "[data-reveal-item],[data-reveal]",
        ),
      ].filter((el) => el.style.opacity === "0" || el.style.transform);
      expect(hidden).toHaveLength(0);
      unmount();
    },
  );
});
