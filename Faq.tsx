import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { faqs } from "@/data/content";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="border-y border-line bg-panel py-32 md:py-[150px]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-8">
        <Reveal className="mb-14">
          <h2 className="font-display text-3xl font-semibold uppercase text-chrome-1 md:text-5xl">FAQ</h2>
        </Reveal>

        <Reveal className="mx-auto max-w-3xl">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q} className="border-b border-line">
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-base text-chrome-1 md:text-lg"
                >
                  {item.q}
                  <Plus
                    size={20}
                    className={`flex-none text-blue-2 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                  />
                </button>
                <div
                  className="grid overflow-hidden transition-all duration-300"
                  style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-6 text-[15px] leading-[1.75] text-dim">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
