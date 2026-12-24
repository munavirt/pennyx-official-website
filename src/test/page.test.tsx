import { describe, expect, it, vi, afterEach } from "vitest";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "@/App";
import { PAGES, REDIRECTS, getMeta, NOT_FOUND_META } from "@/app/seo";
import { NAV_LINKS } from "@/components/home/Nav";
import { ContactForm } from "@/components/contact/ContactForm";
import { SECURITY_GROUPS } from "@/content/security";
import { LAUNCH } from "@/content/launch";
import { LEGAL_DOCS } from "@/content/legal";
import { LEGAL_TEXT } from "@/content/legal-text";

// jsdom has no layout, IntersectionObserver or ResizeObserver; stub what the page touches.
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.assign(globalThis, {
  IntersectionObserver: NoopObserver,
  ResizeObserver: NoopObserver,
});

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

/** Wait for the lazily loaded page and return its main element. */
async function page(path: string) {
  const utils = renderAt(path);
  const h1 = await screen.findByRole(
    "heading",
    { level: 1 },
    { timeout: 4000 },
  );
  return { ...utils, h1, main: utils.container.querySelector("main")! };
}

// Figures that would imply live prices, balances, statistics or service levels.
const FAKE_FIGURES =
  /₹\s?\d|\b\d[\d,]*(\.\d+)?\s?USDT\b|\b\d+(\.\d+)?\s?%|24\s?\/\s?7|\d+\+?\s?(users|customers|orders)/i;

describe("Routes", () => {
  it.each(PAGES.map((p) => p.path))(
    "%s renders one H1 inside the shared layout",
    async (path) => {
      const { container } = await page(path);
      expect(container.querySelectorAll("h1")).toHaveLength(1);
      expect(
        container.querySelector("header nav[aria-label='Primary']"),
      ).not.toBeNull();
      expect(container.querySelector("footer")).not.toBeNull();
    },
  );

  it.each(PAGES.map((p) => p.path))(
    "%s contains no invented figures",
    async (path) => {
      const { main } = await page(path);
      expect(main.textContent ?? "").not.toMatch(FAKE_FIGURES);
    },
  );

  it.each(REDIRECTS)("redirects $from to $to", async ({ from, to }) => {
    const { h1 } = await page(from);
    const target = PAGES.find((p) => p.path === to)!;
    expect(target.title).toContain(h1.textContent!.replace(/\.$/, ""));
  });

  it("shows the branded 404 for unknown paths, guides and legal documents", async () => {
    for (const path of ["/nope", "/learn/nope", "/legal/nope"]) {
      const { h1, unmount } = await page(path);
      expect(h1).toHaveTextContent(/doesn.t lead anywhere/i);
      unmount();
    }
  });
});

describe("Homepage", () => {
  it("keeps the agreed section order", async () => {
    const { main } = await page("/");
    const ids = [...main.querySelectorAll(":scope > section")].map((s) => s.id);
    expect(ids).toEqual([
      "top",
      "services",
      "how-it-works",
      "platform",
      "why-pennyx",
      "networks",
      "learn",
      "faq",
      "contact",
      "cta",
    ]);
  });

  it("restores the original isometric CityScene in the hero", async () => {
    const { main } = await page("/");
    const hero = main.querySelector("#top")!;
    expect(
      within(hero as HTMLElement).getByRole("img", {
        name: /isometric illustration of a pennyx city/i,
      }),
    ).toBeInTheDocument();
    expect(hero.textContent).toMatch(/your usdt journey/i);
  });

  it("has a stable, accessible hero headline with no status pill", async () => {
    const { main } = await page("/");
    const hero = main.querySelector("#top")!;
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "Your USDT journey starts here.",
    );
    // Rotating variations are visual only and stacked in one grid cell.
    const heads = hero.querySelectorAll(".pp-hero-headline");
    expect(heads.length).toBe(3);
    expect(heads[0]!.closest("[aria-hidden='true']")).not.toBeNull();
    expect(hero.textContent).not.toMatch(/coming soon/i);
    expect(hero.querySelector(".pp-hero-underline")).toBeNull();
  });

  it("states the launch once instead of badging every feature", async () => {
    const { main } = await page("/");
    for (const id of ["services", "how-it-works", "platform"])
      expect(main.querySelector(`#${id}`)!.textContent, id).not.toMatch(
        /coming soon/i,
      );
    expect(main.querySelector("#cta")!.textContent).toMatch(
      /building something for you/i,
    );
    expect(main.querySelector("#cta")!.textContent).toContain(LAUNCH.body);
  });

  it("shows TRC20 as available and ERC20/BEP20 as coming soon", async () => {
    const { main } = await page("/");
    const items = [...main.querySelectorAll("#networks li")];
    const status = (std: string) =>
      items.find((li) => li.textContent!.includes(std))!.textContent!;
    expect(status("TRC20")).toMatch(/available/i);
    expect(status("TRC20")).not.toMatch(/coming soon/i);
    expect(status("ERC20")).toMatch(/coming soon/i);
    expect(status("BEP20")).toMatch(/coming soon/i);
    expect(main.querySelector("#networks")!.textContent).not.toMatch(
      /planned/i,
    );
  });
});

describe("Product accuracy", () => {
  it.each(["/buy-usdt", "/sell-usdt"])(
    "%s says the platform is under construction, without a badge",
    async (path) => {
      const { main } = await page(path);
      expect(main.textContent).toContain(LAUNCH.title);
      expect(main.textContent).toMatch(/will be available soon/i);
      expect(main.textContent).not.toMatch(/(buy|sell) usdt · coming soon/i);
      expect(main.querySelector("form")).toBeNull();
    },
  );

  it("hides app links while the customer app URL is not configured", async () => {
    renderAt("/");
    await screen.findByRole("heading", { level: 1 });
    expect(screen.queryByRole("link", { name: /open app/i })).toBeNull();
  });

  it("marks nothing on the security page as verified in production", () => {
    const statuses = SECURITY_GROUPS.flatMap((g) =>
      g.items.map((i) => i.status),
    );
    expect(statuses).not.toContain("verified");
    const kyc = SECURITY_GROUPS.flatMap((g) => g.items).find((i) =>
      /kyc/i.test(i.title),
    )!;
    expect(kyc.status).toBe("in-code");
  });
});

describe("Navigation", () => {
  const known = new Set(PAGES.map((p) => p.path));
  it("only links to pages that exist", async () => {
    const { container } = await page("/");
    for (const l of NAV_LINKS) expect(known.has(l.to)).toBe(true);
    const internal = [...container.querySelectorAll("a[href^='/']")].map(
      (a) => a.getAttribute("href")!.split("#")[0]!,
    );
    for (const href of internal) expect(known.has(href), href).toBe(true);
  });

  it("opens and closes the mobile menu", async () => {
    renderAt("/");
    const toggle = await screen.findByRole("button", { name: /open menu/i });
    expect(document.getElementById("mobile-menu")).toHaveAttribute("hidden");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("mobile-menu")).not.toHaveAttribute(
      "hidden",
    );
    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});

describe("Legal documents", () => {
  const paths = LEGAL_DOCS.map((d) => `/legal/${d.slug}`);

  it("lists every legal page in the footer, in order", async () => {
    const { container } = await page("/");
    const column = container.querySelector("footer nav[aria-label='Legal']")!;
    expect(
      [...column.querySelectorAll("a")].map((a) => a.getAttribute("href")),
    ).toEqual(paths);
  });

  it.each(LEGAL_DOCS)(
    "$slug shows its details, contents and draft status",
    async (doc) => {
      const { container, h1, main } = await page(`/legal/${doc.slug}`);
      expect(h1).toHaveTextContent(doc.title);
      expect(main.textContent).toContain(doc.version);
      expect(main.textContent).toMatch(/last updated/i);
      expect(main.textContent).toMatch(/effective from/i);
      const note = main.querySelector("[role='note']");
      if (doc.effective === null)
        expect(note).toHaveTextContent(/not a published policy/i);
      else expect(note).toBeNull();
      const toc = [
        ...container.querySelectorAll("nav[aria-label='Contents'] a"),
      ].map((a) => a.getAttribute("href")!.slice(1));
      const ids = LEGAL_TEXT[doc.slug].map((s) => s.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(new Set(toc)).toEqual(new Set(ids));
      for (const id of ids)
        expect(container.querySelectorAll(`#${id}`)).toHaveLength(1);
      // Never leak drafting markers, and never claim an approval.
      expect(main.textContent).not.toMatch(
        /\[confirm|\[verify|required\]|to be completed|finpay|\*\*|\]\(/i,
      );
      expect(main.textContent).not.toMatch(
        /(rbi|fiu-ind|government)[- ](approved|registered|authorised)/i,
      );
    },
  );

  it("only links to pages and sections that exist", async () => {
    const known = new Set(PAGES.map((p) => p.path));
    for (const path of paths) {
      const { main, unmount } = await page(path);
      for (const a of main.querySelectorAll("a[href^='/']")) {
        const [to, hash] = a.getAttribute("href")!.split("#");
        expect(known.has(to!), to).toBe(true);
        const target = LEGAL_DOCS.find((d) => `/legal/${d.slug}` === to);
        if (hash && target)
          expect(LEGAL_TEXT[target.slug].map((s) => s.id)).toContain(hash);
      }
      unmount();
    }
  });

  it("cannot be in effect with open review points", () => {
    for (const d of LEGAL_DOCS.filter((x) => x.effective !== null))
      expect(JSON.stringify(LEGAL_TEXT[d.slug])).not.toContain('"review"');
  });
});

describe("SEO metadata", () => {
  it("gives every page a unique title and description", () => {
    expect(new Set(PAGES.map((p) => p.title)).size).toBe(PAGES.length);
    expect(new Set(PAGES.map((p) => p.description)).size).toBe(PAGES.length);
    for (const p of PAGES)
      expect(p.description.length).toBeLessThanOrEqual(170);
  });

  it("keeps drafts and the 404 out of the index", () => {
    for (const d of LEGAL_DOCS) {
      const p = getMeta(`/legal/${d.slug}`);
      expect(p.index).toBe(d.effective !== null);
      expect(p.sitemap).toBe(d.effective !== null);
    }
    expect(getMeta("/missing")).toBe(NOT_FOUND_META);
    expect(NOT_FOUND_META.index).toBe(false);
  });
});

describe("Contact form", () => {
  afterEach(() => vi.restoreAllMocks());

  it("cannot be submitted when unconfigured, without a visible banner", () => {
    const { container } = render(<ContactForm endpoint={null} />);
    const button = screen.getByRole("button", { name: /send message/i });
    expect(button).toBeDisabled();
    // The reason is announced to assistive technology, not shown as a banner.
    expect(button).toHaveAccessibleDescription(/not available yet/i);
    expect(container.textContent).not.toMatch(/preparing our enquiry form/i);
    expect(container.querySelector("svg")).toBeNull();
    // Only the heading, the four labelled fields and the button.
    const form = container.querySelector("form")!;
    expect(form.querySelectorAll("input, textarea").length).toBe(4);
    expect(form.querySelectorAll("button").length).toBe(1);
    expect(screen.queryByText(/has been sent/i)).toBeNull();
  });

  it("treats phone as optional but validates Indian numbers when given", async () => {
    render(<ContactForm endpoint="https://example.test/enquiries" />);
    const phone = screen.getByLabelText(/phone number/i);
    expect(phone).toHaveAttribute("type", "tel");
    expect(phone).not.toHaveAttribute("aria-invalid");
    fireEvent.change(phone, { target: { value: "12345" } });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(
      await screen.findByText(/valid indian mobile number/i),
    ).toBeInTheDocument();
    fireEvent.change(phone, { target: { value: "+91 98470 12345" } });
    fireEvent.blur(phone);
    await waitFor(() =>
      expect(screen.queryByText(/valid indian mobile number/i)).toBeNull(),
    );
  });

  it("validates name, email and message", async () => {
    render(<ContactForm endpoint="https://example.test/enquiries" />);
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(
      await screen.findByText(/please enter your name/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/please enter your email address/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/at least 20 characters/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^name$/i)).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  const fill = () => {
    fireEvent.change(screen.getByLabelText(/^name$/i), {
      target: { value: "Asha Menon" },
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "asha@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/^message$/i), {
      target: { value: "When will PennyX launch in Kerala?" },
    });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
  };

  it("shows success only for a successful response", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response("{}", { status: 201 }));
    render(<ContactForm endpoint="https://example.test/enquiries" />);
    fill();
    expect(
      await screen.findByText(/your message has been sent/i),
    ).toBeInTheDocument();
    const [, init] = fetchMock.mock.calls[0]!;
    expect(JSON.parse(String(init!.body))).toEqual({
      name: "Asha Menon",
      email: "asha@example.com",
      message: "When will PennyX launch in Kerala?",
    });
  });

  it("shows an error, not success, when the request fails", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("", { status: 500 }),
    );
    render(<ContactForm endpoint="https://example.test/enquiries" />);
    fill();
    expect(await screen.findByText(/could not be sent/i)).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.queryByText(/has been sent/i)).toBeNull(),
    );
  });
});

describe("Contact details", () => {
  it.each(["/", "/contact"])(
    "%s links to the owner-supplied phone and email",
    async (path) => {
      const { container } = await page(path);
      const scope =
        path === "/" ? container.querySelector("#contact")! : container;
      const tel = scope.querySelector("a[href='tel:+917306586381']");
      const mail = scope.querySelector(
        "a[href='mailto:pennyblacklabs@gmail.com']",
      );
      expect(tel).toHaveAccessibleName(/call .*\+91 73065 86381/i);
      expect(mail).toHaveAccessibleName(/email .*pennyblacklabs@gmail\.com/i);
      // No other contact channels are invented.
      expect(
        [...scope.querySelectorAll("a[href^='mailto:'],a[href^='tel:']")]
          .length,
      ).toBe(2);
      expect(scope.textContent).not.toMatch(/whatsapp|24\/7|support hours/i);
    },
  );
});

describe("PennyX brand", () => {
  it.each(PAGES.map((p) => p.path))(
    "%s shows no old brand name",
    async (path) => {
      const { container } = await page(path);
      const text = container.textContent ?? "";
      const labels = [
        ...container.querySelectorAll("[aria-label],[alt],[title]"),
      ]
        .map(
          (e) =>
            `${e.getAttribute("aria-label")} ${e.getAttribute("alt")} ${e.getAttribute("title")}`,
        )
        .join(" ");
      expect(`${text} ${labels}`).not.toMatch(/exomaze|penny\s?pay/i);
      expect(text).toMatch(/PennyX/);
    },
  );

  it("uses a text-only wordmark in the navigation and footer", async () => {
    const { container } = await page("/");
    const homeLinks = container.querySelectorAll("a[aria-label='PennyX home']");
    expect(homeLinks).toHaveLength(2);
    for (const a of homeLinks) {
      expect(a.textContent).toBe("PennyX");
      expect(a.querySelector("svg, img")).toBeNull();
    }
  });

  it("keeps the legal entity name separate from the brand", () => {
    const meta = PAGES.find((p) => p.path === "/")!;
    const org = meta.jsonLd!.find((j) => j["@type"] === "Organization")!;
    expect(org["name"]).toBe("PENNYBLACK LABS PRIVATE LIMITED");
    expect(org["brand"]).toEqual({ "@type": "Brand", name: "PennyX" });
  });
});
