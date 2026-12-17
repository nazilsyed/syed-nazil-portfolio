"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav, whatsappHref } from "@/content/site";

export function AvailablePill({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12.5px] font-medium text-fg/90 ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60 motion-reduce:hidden" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
      </span>
      {nav.available}
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-white/[0.06] bg-ink/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="container-site flex h-[72px] items-center justify-between gap-4">
        <a href="#top" className="font-display text-[19px] font-semibold tracking-[-0.02em]" onClick={() => setOpen(false)}>
          {nav.name}
          <span className="text-lime">.</span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] p-1">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block rounded-full px-4 py-2 text-[14px] text-fg/80 transition hover:bg-white/[0.06] hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <AvailablePill className="hidden md:inline-flex" />
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-lime hidden !px-5 !py-2.5 !text-[14px] sm:inline-flex">
            {nav.cta} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

    </header>
      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-8 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="flex flex-col gap-1">
              {nav.links.map((l, i) => (
                <m.li key={l.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-white/[0.06] py-4 font-display text-[40px] font-semibold tracking-[-0.03em]"
                  >
                    <span className="font-sans text-[13px] font-medium text-muted">0{i + 1}</span>
                    {l.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <div className="flex flex-col gap-4">
              <AvailablePill className="self-start" />
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-lime w-full">
                {nav.cta} on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}
