"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { NAV, BOOK_CLASS_URL } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // highlight the section in view
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap bar-inner flex h-full items-center justify-between gap-6">
        <a href="#home" aria-label="RITE Bali, back to top" className="logo-link" onClick={() => setOpen(false)}>
          <img src="/img/logo.png" alt="RITE" width={480} height={160} className="h-[30px] w-auto" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-[clamp(18px,2.2vw,36px)] lg:flex">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="nav-link u-link" aria-current={active === n.id ? "true" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={BOOK_CLASS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light hidden min-h-[42px] sm:inline-flex">
            <span className="btn-label">Book a class</span>
          </a>
          <button
            type="button"
            className="relative grid h-11 w-11 place-items-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`absolute h-px w-6 bg-[var(--bone)] transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span className={`absolute h-px w-6 bg-[var(--bone)] transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu: sits under the header bar, removed from the DOM when closed */}
      {open && (
        <div id="mobile-menu" className="mobile-menu fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 flex flex-col justify-between overflow-y-auto bg-[var(--ink)] py-6 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="border-b border-[var(--line-d)] py-3 text-[34px] leading-tight"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a href={BOOK_CLASS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid-light mt-6 w-full">
            <span className="btn-label">Book a class</span>
          </a>
        </div>
      )}
    </header>
  );
}
