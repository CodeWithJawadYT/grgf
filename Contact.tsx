import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/ui/reveal";

const fieldClasses =
  "w-full rounded-sm border border-line bg-panel-2 px-4 py-3.5 text-sm text-chrome-1 outline-none transition focus:border-blue-2";
const labelClasses = "font-display text-[11px] uppercase tracking-wide text-dim";

export function Contact() {
  const [note, setNote] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNote(
      "Thanks — your message is ready to send. Connect this form to your inbox (e.g. Formspree, Resend) to receive submissions."
    );
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="py-32 md:py-[150px]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-8">
        <div className="grid gap-16 md:grid-cols-2">
          <Reveal>
            <div className="flex items-center gap-3 font-display text-xs uppercase tracking-[0.22em] text-blue-2">
              <span className="h-px w-6 bg-blue" />
              Get In Touch
            </div>
            <h2 className="mt-6 font-display text-4xl font-semibold uppercase text-chrome-1 md:text-[54px]">
              Have a Project
              <br />
              In Mind?
            </h2>
            <p className="mt-6 max-w-md text-base leading-[1.8] text-dim">
              Let's turn your idea into a high-performance digital experience.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact-form"
                className="rounded-sm bg-white px-7 py-4 font-display text-xs font-semibold uppercase tracking-wide text-void transition hover:-translate-y-0.5 hover:bg-blue hover:text-white"
              >
                Start a Project
              </a>
              <a
                href="#work"
                className="rounded-sm border border-line px-7 py-4 font-display text-xs font-semibold uppercase tracking-wide text-chrome-1 transition hover:-translate-y-0.5 hover:border-blue-2 hover:text-blue-2"
              >
                View Our Work
              </a>
            </div>
            <div className="mt-10 flex flex-col gap-2">
              <a href="mailto:jawyxdevs@gmail.com" className="font-display text-sm text-chrome-2 hover:text-blue-2">
                jawyxdevs@gmail.com
              </a>
              <a href="tel:+923151082775" className="font-display text-sm text-chrome-2 hover:text-blue-2">
                0315 1082775
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form id="contact-form" onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className={labelClasses} htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" required className={fieldClasses} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className={labelClasses} htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required className={fieldClasses} />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className={labelClasses} htmlFor="company">Company</label>
                  <input id="company" name="company" type="text" className={fieldClasses} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className={labelClasses} htmlFor="projectType">Project Type</label>
                  <select id="projectType" name="projectType" className={fieldClasses}>
                    <option>Business Website</option>
                    <option>3D / Interactive Experience</option>
                    <option>E-Commerce</option>
                    <option>Portfolio</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className={labelClasses} htmlFor="budget">Budget</label>
                <select id="budget" name="budget" className={fieldClasses}>
                  <option>$149 — Starter</option>
                  <option>$299 — Professional</option>
                  <option>$499 — Elite</option>
                  <option>Not sure yet</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className={labelClasses} htmlFor="message">Message</label>
                <textarea id="message" name="message" required rows={4} className={`${fieldClasses} resize-y`} />
              </div>

              <button
                type="submit"
                className="mt-1 rounded-sm bg-white px-7 py-4 font-display text-xs font-semibold uppercase tracking-wide text-void transition hover:-translate-y-0.5 hover:bg-blue hover:text-white"
              >
                Send Message
              </button>
              {note && <p className="text-xs text-blue-2">{note}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
