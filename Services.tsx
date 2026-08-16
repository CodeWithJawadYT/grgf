import { Reveal } from "@/components/ui/reveal";
import { services } from "@/data/content";

export function Services() {
  return (
    <section id="services" className="border-y border-line bg-panel py-32 md:py-[150px]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-8">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-10">
          <Reveal>
            <h2 className="max-w-xl font-display text-3xl font-semibold uppercase text-chrome-1 md:text-5xl">
              Services
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xs text-[15px] leading-[1.7] text-dim">
              Seven disciplines, one connected build — from first pixel to search visibility.
            </p>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="border border-b-0 border-line">
            {services.map((s) => (
              <div
                key={s.num}
                className="group relative grid grid-cols-[50px_1fr] items-center gap-6 overflow-hidden border-b border-line px-6 py-8 transition-colors hover:bg-panel-2 md:grid-cols-[90px_1fr_200px] md:px-8"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-0 bg-gradient-to-r from-blue/25 to-transparent transition-all duration-500 group-hover:w-full"
                />
                <div className="relative z-10 font-display text-sm text-chrome-3">{s.num}</div>
                <div className="relative z-10">
                  <div className="font-display text-lg uppercase tracking-wide text-chrome-1 md:text-xl">
                    {s.title}
                  </div>
                  <div className="mt-1 text-sm leading-relaxed text-dim">{s.desc}</div>
                </div>
                <div className="relative z-10 hidden justify-self-end font-display text-[11px] uppercase tracking-[0.15em] text-blue-2 md:block">
                  {s.tag}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
