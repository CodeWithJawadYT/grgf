import { Reveal } from "@/components/ui/reveal";
import { work } from "@/data/content";

export function Work() {
  return (
    <section id="work" className="py-32 md:py-[150px]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-8">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-10">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold uppercase text-chrome-1 md:text-5xl">
              Selected Work
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xs text-[15px] leading-[1.7] text-dim">Real projects, shipped for real clients.</p>
          </Reveal>
        </div>

        <div className="flex flex-col gap-px border border-line bg-line">
          {work.map((project, i) => (
            <Reveal key={project.name} delay={i * 60}>
              <div
                className={`grid min-h-[280px] bg-void md:min-h-[340px] md:grid-cols-[1fr_1.15fr] ${
                  i % 2 === 1 ? "md:grid-cols-[1.15fr_1fr]" : ""
                }`}
              >
                <div className={`flex flex-col justify-center gap-4 p-8 md:p-12 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className="font-display text-xs text-chrome-3">{project.num}</div>
                  <div className="font-display text-[11px] uppercase tracking-[0.18em] text-blue-2">
                    {project.category}
                  </div>
                  <h3 className="font-display text-2xl uppercase text-chrome-1 md:text-[28px]">{project.name}</h3>
                  <p className="max-w-sm text-sm leading-[1.7] text-dim">{project.desc}</p>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-1 inline-flex w-fit items-center gap-2 border-b border-chrome-3 pb-1 font-display text-xs uppercase tracking-wide text-chrome-1 transition-all hover:gap-3 hover:border-blue-2 hover:text-blue-2"
                  >
                    Visit Website <span aria-hidden>&rarr;</span>
                  </a>
                </div>
                <div className="group relative flex min-h-[220px] items-center justify-center overflow-hidden bg-panel-2">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent to-blue/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="select-none font-display text-5xl font-bold uppercase text-chrome-3/40 transition-all duration-500 group-hover:scale-110 group-hover:text-blue-2/60 md:text-7xl">
                    {project.glyph}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
