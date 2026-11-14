import { Shield, Target, Lock, Headphones } from "lucide-react";
import { useGsap, gsap } from "@/hooks/use-gsap";
import { SectionShell } from "@/components/route/SectionShell";

const BLOCKS = [
  {
    title: "Verified payment instructions",
    desc: "Follow the order-specific payment or transfer details provided in your account.",
    icon: Shield,
  },
  {
    title: "Network and address verification",
    desc: "Always check the selected network and wallet address before sending USDT.",
    icon: Target,
  },
  {
    title: "Your information, protected",
    desc: "Your personal data is handled securely and used only for account and transaction purposes.",
    icon: Lock,
  },
  {
    title: "Guidance and support",
    desc: "If something is unclear, our support team is available through the platform.",
    icon: Headphones,
  },
];

export function Security() {
  const ref = useGsap(({ root }) => {
    const q = gsap.utils.selector(root);
    gsap.fromTo(
      q(".pp-sec-head > *"),
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root, start: "top 95%" },
      },
    );
    gsap.fromTo(
      q(".pp-sec-card"),
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root, start: "top 95%" },
      },
    );
  });

  return (
    <SectionShell id="security" pad="product">
      <span id="about" aria-hidden="true" className="absolute -top-16" />
      <div ref={ref} className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
        {/* Left Column: Heading and Description */}
        <div className="pp-sec-head lg:col-span-5 lg:sticky lg:top-28">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-text">
            SECURITY & TRANSPARENCY
          </p>
          <h2 className="text-balance font-display text-[clamp(2.3rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-foreground">
            Know what you're doing before you transact.
          </h2>
          <p className="mt-5 text-pretty text-[1.0625rem] leading-[1.65] text-muted-foreground">
            Digital asset transactions require attention to detail. PennyX provides the information
            and instructions you need to make informed decisions at every step.
          </p>
        </div>

        {/* Right Column: 2x2 Grid of Information Blocks */}
        <div className="pp-sec-grid lg:col-span-7">
          <div className="grid gap-5 sm:grid-cols-2">
            {BLOCKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="pp-sec-card group flex flex-col justify-between rounded-3xl border border-border/80 bg-card p-7 shadow-[0_4px_24px_-10px_rgba(25,25,35,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-accent-soft text-primary-text transition-transform duration-200 group-hover:scale-105">
                      <Icon size={22} aria-hidden="true" />
                    </div>

                    <h3 className="mt-5 font-display text-base font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
