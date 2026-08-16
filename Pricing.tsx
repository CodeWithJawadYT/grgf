import { Reveal } from "@/components/ui/reveal";
import { pricing } from "@/data/content";

export function Pricing() {
  return (
    <section id="pricing" className="border-y border-line bg-panel py-32 md:py-[150px]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-8">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-10">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold uppercase text-chrome-1 md:text-5xl">Pricing</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xs text-[15px] leading-[1.7] text-dim">
              Three tiers. No hidden fees, no bloated add-ons.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
          {pricing.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 100}>
              <div className={`relative flex h-full flex-col p-9 ${plan.recommended ? "bg-panel-2" : "bg-void"}`}>
                {plan.recommended && (
                  <span className="absolute right-0 top-0 bg-blue px-3 py-1.5 font-display text-[10px] uppercase tracking-wide text-white">
                    Recommended
                  </span>
                )}
                <div className="font-display text-xs uppercase tracking-wide text-chrome-2">{plan.name}</div>
                <div className="my-5 font-display text-5xl text-chrome-1">{plan.price}</div>
                <ul className="mb-8 flex flex-1 flex-col gap-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="relative pl-5 text-sm leading-snug text-dim">
                      <span className="absolute left-0 top-[9px] h-px w-2 bg-blue-2" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`inline-flex w-full items-center justify-center rounded-sm px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-wide transition hover:-translate-y-0.5 ${
                    plan.recommended
                      ? "bg-white text-void hover:bg-blue hover:text-white"
                      : "border border-line text-chrome-1 hover:border-blue-2 hover:text-blue-2"
                  }`}
                >
                  Start a Project
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
