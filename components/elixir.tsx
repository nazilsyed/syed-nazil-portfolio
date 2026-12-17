"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { Expand } from "lucide-react";
import { elixir } from "@/content/site";
import { Pic, PhoneFrame, Rich, SectionLabel } from "./ui";
import { Zoom } from "./lightbox";
import { Reveal, RevealItem } from "./motion";

export function ElixirCase() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const m = elixir.markets[active];
  const gallery = [m.table, ...m.results];
  const visible = m.results.slice(0, 4);
  const extra = m.results.length - visible.length;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = elixir.markets.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    else if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="container-site">
        <Reveal className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <RevealItem className="flex flex-wrap items-center gap-3">
              <SectionLabel>{elixir.label}</SectionLabel>
              <span className="rounded-full bg-purple px-3 py-1 text-[12.5px] font-semibold text-white">{elixir.tag}</span>
            </RevealItem>
            <RevealItem as="h2" className="display mt-6 text-[clamp(2.4rem,5.4vw,4.6rem)]">
              <span className="mb-3 block font-sans text-[15px] font-semibold uppercase tracking-[0.14em] text-purple-light">
                {elixir.client}
              </span>
              <Rich text={elixir.title} />
            </RevealItem>
            <RevealItem as="p" className="mt-6 max-w-[38rem] text-[17px] leading-relaxed text-muted">
              {elixir.intro}
            </RevealItem>

            <RevealItem className="mt-10">
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-4">
                {elixir.totals.map((t) => (
                  <div key={t.label} className="bg-ink-2 px-5 py-5">
                    <dt className="sr-only">{t.label}</dt>
                    <dd>
                      <span className="display block text-[clamp(1.9rem,3.6vw,2.7rem)] text-lime">{t.value}</span>
                      <span className="mt-1 block text-[13px] text-muted">{t.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </RevealItem>
          </div>

          <RevealItem className="flex flex-col items-center justify-center">
            <div className="flex w-full items-start justify-center gap-4 sm:gap-6">
              <Zoom gallery={[elixir.social.profile, elixir.social.grid]} index={0} className="w-[44%] max-w-[210px]">
                <PhoneFrame img={elixir.social.profile} rotate={-3} sizes="(min-width: 1024px) 210px, 42vw" />
              </Zoom>
              <Zoom gallery={[elixir.social.profile, elixir.social.grid]} index={1} className="mt-10 w-[44%] max-w-[210px]">
                <PhoneFrame img={elixir.social.grid} rotate={3} sizes="(min-width: 1024px) 210px, 42vw" />
              </Zoom>
            </div>
            <p className="label mt-7">
              <span aria-hidden="true">[ </span>
              {elixir.social.caption}
              <span aria-hidden="true"> ]</span>
            </p>
          </RevealItem>
        </Reveal>

        {/* Market switcher */}
        <div className="mt-16 sm:mt-20">
          <div
            role="tablist"
            aria-label="Choose a market"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0"
          >
            {elixir.markets.map((mk, i) => {
              const selected = i === active;
              return (
                <button
                  key={mk.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${mk.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${mk.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`shrink-0 rounded-full border px-5 py-3 text-[14.5px] font-semibold transition-colors ${
                    selected
                      ? "border-purple bg-purple text-white shadow-[0_8px_30px_-8px_rgba(123,47,247,0.8)]"
                      : "border-white/12 bg-white/[0.03] text-fg/75 hover:border-white/30 hover:text-fg"
                  }`}
                >
                  {mk.name}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={m.id}
              role="tabpanel"
              id={`panel-${m.id}`}
              aria-labelledby={`tab-${m.id}`}
              tabIndex={0}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="mt-6 rounded-card border border-line bg-ink-2 p-4 sm:p-7"
            >
              <dl className={`grid grid-cols-2 gap-3 ${m.stats.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                {m.stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-white/[0.06] bg-ink/60 px-4 py-4 sm:px-5">
                    <dt className="text-[12.5px] font-medium uppercase tracking-[0.1em] text-muted">{s.label}</dt>
                    <dd className="display mt-2 text-[clamp(1.6rem,3.2vw,2.4rem)] text-lime">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <Zoom gallery={gallery} index={0} className="group mt-5">
                <div className="relative rounded-2xl border border-white/[0.06] bg-ink/60 p-2 sm:p-3">
                  <div className="shot">
                    <Pic src={m.table.src} alt={m.table.alt} sizes="(min-width: 1280px) 1180px, 95vw" className="h-auto w-full" />
                  </div>
                  <span className="absolute right-4 top-4 hidden items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-[12px] font-medium text-fg opacity-0 transition group-hover:opacity-100 sm:inline-flex">
                    <Expand size={13} aria-hidden="true" /> View full size
                  </span>
                </div>
              </Zoom>

              <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {visible.map((r, i) => (
                  <li key={r.src}>
                    <Zoom
                      gallery={gallery}
                      index={i + 1}
                      label={i === visible.length - 1 && extra > 0 ? `+${extra} more results — view all` : undefined}
                      className="card card-hover !bg-ink/60 p-2 sm:p-3"
                    >
                      <div className="shot relative">
                        <Pic src={r.src} alt={r.alt} sizes="(min-width: 1024px) 580px, (min-width: 640px) 46vw, 92vw" className="h-auto w-full" />
                        {i === visible.length - 1 && extra > 0 && (
                          <span className="absolute inset-0 grid place-items-center bg-ink/75 backdrop-blur-[2px]">
                            <span className="display text-[2.4rem] text-lime">+{extra}</span>
                            <span className="sr-only">more results</span>
                          </span>
                        )}
                      </div>
                    </Zoom>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
