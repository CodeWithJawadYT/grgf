import logo from "@/assets/logo.jpg";
import { nav } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-line py-11">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-6 md:px-8">
        <a href="#home" className="flex items-center gap-2">
          <img src={logo} alt="JawyXDevs" className="h-7 w-7 rounded-full object-cover" />
        </a>
        <div className="flex flex-wrap gap-6">
          {nav
            .filter((n) => n.label !== "FAQ")
            .map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-display text-[13px] text-chrome-2 hover:text-blue-2"
              >
                {item.label}
              </a>
            ))}
        </div>
        <div className="font-display text-xs text-chrome-3">&copy; 2026 JawyXDevs. All rights reserved.</div>
      </div>
    </footer>
  );
}
