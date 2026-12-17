import { ArrowUpRight, Images } from "lucide-react";
import { upleadsWork, type CaseStudy } from "@/content/site";
import { Pic, PhoneFrame, Rich, SectionLabel } from "./ui";
import { GalleryButton, Zoom } from "./lightbox";
import { Reveal, RevealItem } from "./motion";

function CaseVisual({ c }: { c: CaseStudy }) {
  const idx = (src: string) => Math.max(0, c.gallery.findIndex((g) => g.src === src));
  return (
    <div className="relative overflow-hidden rounded-[20px] border border-white/[0.06] bg-[radial-gradient(120%_90%_at_50%_0%,rgba(123,47,247,0.35),rgba(20,11,34,0.4)_60%)] p-4 sm:p-6">
      {c.phones && (
        <div className="flex items-start justify-center gap-4 pb-2 pt-2 sm:gap-6">
          <Zoom gallery={c.gallery} index={idx(c.phones[0].src)} className="w-[42%] max-w-[190px]">
            <PhoneFrame img={c.phones[0]} rotate={-3} sizes="(min-width: 1024px) 190px, 40vw" />
          </Zoom>
          <Zoom gallery={c.gallery} index={idx(c.phones[1].src)} className="mt-8 w-[42%] max-w-[190px]">
            <PhoneFrame img={c.phones[1]} rotate={3} sizes="(min-width: 1024px) 190px, 40vw" />
          </Zoom>
        </div>
      )}
      <div className={`grid gap-3 ${c.phones ? "mt-5 sm:grid-cols-2" : ""}`}>
        {c.shots.map((s) => (
          <Zoom key={s.src} gallery={c.gallery} index={idx(s.src)} className="rounded-2xl border border-white/[0.07] bg-ink/70 p-2 transition hover:border-white/20">
            <div className="shot">
              <Pic
                src={s.src}
                alt={s.alt}
                sizes={c.phones ? "(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw" : "(min-width: 1024px) 620px, 90vw"}
                className="h-auto w-full"
              />
            </div>
          </Zoom>
        ))}
      </div>
    </div>
  );
}

export function UpleadsCases() {
  return (
    <section className="bg-ink-2 py-24 sm:py-32">
      <div className="container-site">
        <Reveal>
          <RevealItem>
            <SectionLabel>{upleadsWork.label}</SectionLabel>
          </RevealItem>
          <RevealItem as="h2" className="display mt-6 max-w-3xl text-[clamp(2.4rem,5.4vw,4.6rem)]">
            <Rich text={upleadsWork.title} />
          </RevealItem>
        </Reveal>

        <div className="mt-14 flex flex-col gap-8 sm:mt-20 sm:gap-10">
          {upleadsWork.cases.map((c, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={c.id} as="div">
                <RevealItem as="article" className="card card-hover grid items-center gap-8 bg-ink p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
                  <div className={flip ? "lg:order-2" : ""}>
                    <p className="font-display text-[15px] font-semibold text-purple-light">0{i + 1}</p>
                    <h3 className="display mt-3 text-[clamp(2rem,4vw,3.2rem)]">{c.client}</h3>
                    <p className="mt-2 text-[15px] text-muted">{c.industry}</p>

                    <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">My role</p>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {c.roles.map((r) => (
                        <li key={r} className="chip">
                          {r}
                        </li>
                      ))}
                    </ul>

                    {c.highlight && (
                      <p className="display mt-7 text-[clamp(1.55rem,2.8vw,2.2rem)] !leading-[1.12] text-lime">{c.highlight}</p>
                    )}
                    <p className="mt-6 max-w-[34rem] text-[16.5px] leading-relaxed text-fg/85">{c.result}</p>

                    <GalleryButton gallery={c.gallery} className="btn btn-ghost mt-8">
                      <Images size={17} aria-hidden="true" />
                      {upleadsWork.viewAll}
                      <span className="text-muted">({c.gallery.length})</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </GalleryButton>
                  </div>
                  <div className={flip ? "lg:order-1" : ""}>
                    <CaseVisual c={c} />
                  </div>
                </RevealItem>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
