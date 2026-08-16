import { Reveal } from "@/components/ui/reveal";

const capabilities = [
  "Custom Websites",
  "Interactive 3D Experiences",
  "Modern UI/UX",
  "SEO-Ready Websites",
  "AEO-Ready Content",
  "GEO-Ready Architecture",
];

export function About() {
  return (
    <section id="about" className="py-32 md:py-[150px]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-8">
        <Reveal className="mb-16">
          <h2 className="max-w-2xl font-display text-3xl font-semibold uppercase text-chrome-1 md:text-5xl">
            We Don't Just Build Websites. We Build Digital Experiences.
          </h2>
        </Reveal>

        <div className="grid gap-14 md:grid-cols-2 md:gap-16">
          <Reveal>
            <p className="mb-5 text-base leading-[1.85] text-dim">
              JawyXDevs is an engineering-first studio for brands that refuse to look ordinary online.
              We design and build custom websites, interactive 3D experiences, and modern interfaces
              engineered around usability and conversion.
            </p>
            <p className="text-base leading-[1.85] text-dim">
              Every build is structured for how people actually find you now — search engines, answer
              engines, and AI systems — without sacrificing the speed and polish a premium brand demands.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-px border border-line bg-line">
              {capabilities.map((cap, i) => (
                <div key={cap} className="bg-void p-6">
                  <div className="font-display text-xs tracking-wide text-blue-2">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="mt-2 font-display text-[15px] text-chrome-1">{cap}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
