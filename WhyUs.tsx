import { Reveal } from "@/components/ui/reveal";
import { whyUs } from "@/data/content";

export function WhyUs() {
  return (
    <section className="py-32 md:py-[150px]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-8">
        <Reveal className="mb-16">
          <h2 className="font-display text-3xl font-semibold uppercase text-chrome-1 md:text-5xl">
            Why JawyXDevs
          </h2>
        </Reveal>

        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 md:grid-cols-5">
          {whyUs.map((item, i) => (
            <Reveal key={item} delay={i * 60}>
              <div className="flex h-full min-h-[190px] flex-col justify-between bg-void p-7">
                <div className="relative h-6 w-6 rounded-full border border-blue-2">
                  <span className="absolute inset-1.5 rounded-full bg-blue-2" />
                </div>
                <h4 className="mt-5 font-display text-[15px] uppercase tracking-wide text-chrome-1">{item}</h4>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
