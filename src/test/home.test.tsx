import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Demo } from "@/components/home/Demo";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { FAQS, HOME_FAQ_IDS, faqsById } from "@/content/faqs";
import { Insights } from "@/components/home/Insights";
import GuidePage from "@/pages/Guide";
import { GUIDES, readingMinutes } from "@/lib/guides";
import { Route, Routes } from "react-router-dom";

describe("Walkthrough", () => {
  it("changes the visible stage with tabs and Next/Back", () => {
    render(<Demo />);
    expect(screen.getByRole("tab", { name: /amount/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    fireEvent.click(screen.getByRole("tab", { name: /payment/i }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent(
      /payment instructions/i,
    );
    fireEvent.click(screen.getByRole("button", { name: /next/i }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent(
      /follow your order/i,
    );
    expect(screen.queryByRole("button", { name: /next/i })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /back/i }));
    expect(screen.getByRole("tab", { name: /payment/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("supports arrow-key navigation between tabs", () => {
    render(<Demo />);
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: /breakdown/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });
});

describe("Walkthrough: buy and sell", () => {
  it("switches between buy and sell flows with a radiogroup", () => {
    render(<Demo />);
    expect(screen.getByRole("radio", { name: "Buy" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("tab", { name: /payment/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Sell" }));
    expect(screen.getByRole("radio", { name: "Sell" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("tab", { name: /transfer/i })).toBeInTheDocument();
    expect(screen.queryByRole("tab", { name: /payment/i })).toBeNull();
  });

  it("never shows a numeric rate for selling", () => {
    render(<Demo />);
    fireEvent.click(screen.getByRole("radio", { name: "Sell" }));
    fireEvent.click(screen.getByRole("tab", { name: /breakdown/i }));
    expect(document.body.textContent).not.toMatch(/\d+\.\d+\s*USDT|₹\s*\d/);
    expect(
      screen.getAllByText(/shown before you confirm/i).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText(/illustrative/i)).toBeInTheDocument();
  });
});

describe("FAQ accordion", () => {
  const items = faqsById(HOME_FAQ_IDS);
  it("opens one answer at a time and collapses on second click", () => {
    render(<FaqAccordion items={items} />);
    const first = screen.getByRole("button", { name: /what is pennyx/i });
    expect(first).toHaveAttribute("aria-expanded", "true");
    const second = screen.getByRole("button", { name: /available right now/i });
    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });

  it("links each question to its answer region", () => {
    render(<FaqAccordion items={items} />);
    for (const button of screen.getAllByRole("button")) {
      const region = document.getElementById(
        button.getAttribute("aria-controls")!,
      );
      expect(region).not.toBeNull();
      expect(region).toHaveAttribute("aria-labelledby", button.id);
    }
  });

  it("shows five questions on the homepage and 8–12 on the FAQ page", () => {
    expect(items).toHaveLength(5);
    expect(FAQS.length).toBeGreaterThanOrEqual(8);
    expect(FAQS.length).toBeLessThanOrEqual(12);
  });

  it("never promises a launch date", () => {
    const text = FAQS.flatMap((f) => [f.question, ...f.answer]).join(" ");
    expect(text).toMatch(/not announced a launch date/i);
    expect(text).not.toMatch(
      /\b20\d\d\b|january|february|march|april|june|july|august|september|october|november|december|24\/7/i,
    );
  });
});

describe("Learning resources", () => {
  it("links every guide preview to a guide that exists", () => {
    render(
      <MemoryRouter>
        <Insights />
      </MemoryRouter>,
    );
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(GUIDES.length);
    for (const a of links) {
      const slug = a.getAttribute("href")!.replace("/learn/", "");
      expect(GUIDES.some((g) => g.slug === slug)).toBe(true);
    }
  });

  it("computes reading time from the guide text", () => {
    for (const g of GUIDES) {
      const words = [
        g.title,
        g.intro,
        ...g.sections.flatMap((s) => [
          s.heading,
          ...(s.paragraphs ?? []),
          ...(s.items ?? []),
        ]),
      ]
        .join(" ")
        .split(/\s+/).length;
      expect(readingMinutes(g)).toBe(Math.max(1, Math.round(words / 200)));
    }
  });

  it("renders a guide page by slug", () => {
    render(
      <MemoryRouter initialEntries={["/learn/usdt-transactions"]}>
        <Routes>
          <Route path="/learn/:slug" element={<GuidePage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /understanding usdt transactions/i,
    );
  });
});
