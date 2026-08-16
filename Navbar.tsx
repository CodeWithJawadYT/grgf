import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { nav } from "@/data/content";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "border-b border-line bg-void/85 py-3.5 backdrop-blur-lg" : "border-b border-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 md:px-8">
          <a href="#home" className="flex items-center gap-3">
            <img src={logo} alt="JawyXDevs logo" className="h-8 w-8 rounded-full object-cover" />
            <span className="font-display text-sm font-semibold tracking-wide text-chrome-1">JAWYXDEVS</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative font-display text-[13px] uppercase tracking-wide text-chrome-2 transition hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-blue-2 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden rounded-sm bg-white px-6 py-3 font-display text-xs font-semibold uppercase tracking-wide text-void transition hover:-translate-y-0.5 hover:bg-blue hover:text-white md:inline-flex"
          >
            Start a Project
          </a>

          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="p-2 text-chrome-1 md:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] flex flex-col items-center justify-center gap-8 bg-void/98 transition-transform duration-500 ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="absolute right-6 top-6 text-chrome-1"
        >
          <X size={28} />
        </button>
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className="font-display text-2xl uppercase text-chrome-1"
          >
            {item.label}
          </a>
        ))}
      </div>
    </>
  );
}
