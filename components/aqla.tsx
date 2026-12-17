import { ArrowUpRight, Images } from "lucide-react";
import { aqla } from "@/content/site";
import { Pic, PhoneFrame, Rich, SectionLabel } from "./ui";
import { GalleryButton, Zoom } from "./lightbox";
import { Reveal, RevealItem } from "./motion";

function TileHead({ n, title, kind }: { n: string; title: string; kind?: string }) {
  return (
    <div>
      <p className="font-display text-[14px] font-semibold text-purple-light">{n}</p>
      <h3 className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-tight tracking-[-0.02em]">{title}</h3>
      {kind && <p className="mt-1 text-[14px] text-muted">{kind}</p>}
    </div>
  );
}

function Shot({ gallery, index, sizes }: { gallery: { src: string; alt: string }[]; index: number; sizes: string }) {
  const g = gallery[index];
  return (
    <Zoom gallery={gallery} index={index} className="rounded-2xl border border-white/[0.07] bg-ink/70 p-2 transition hover:border-white/20">
      <div className="shot">
        <Pic src={g.src} alt={g.alt} sizes={sizes} className="h-auto w-full" />
      </div>
    </Zoom>
  );
}

export function Aqla() {
  const { healingHands: hh, habzan, aqlaConnect: ac, gbp, oldSite } = aqla;
  const hhGallery = [...hh.gallery];
  const phoneIdx = (src: string) => hhGallery.findIndex((g) => g.src === src);

  return (
    <section id="aqla" className="bg-ink-2 py-24 sm:py-32">
      <div className="container-site">
        <Reveal className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <RevealItem>
              <SectionLabel>{aqla.label}</SectionLabel>
            </RevealItem>
            <RevealItem as="h2" className="display mt-6 text-[clamp(2.4rem,5.4vw,4.6rem)]">
              <Rich text={aqla.title} />
            </RevealItem>
            <RevealItem as="p" className="mt-6 max-w-[36rem] text-[17px] leading-relaxed text-muted">
              <Rich text={aqla.intro} />
            </RevealItem>
          </div>
          <RevealItem>
            <Zoom gallery={oldSite.gallery} index={0} label={`${oldSite.caption} — view full size`} className="group ml-auto max-w-[360px] rounded-2xl border border-white/[0.07] bg-ink/70 p-2 transition hover:border-white/20">
              <div className="overflow-hidden rounded-xl">
                <Pic src={oldSite.image.src} alt={oldSite.image.alt} sizes="360px" className="h-auto w-full transition duration-500 group-hover:scale-[1.03]" />
              </div>
              <p className="px-2 pb-1 pt-3 text-[12.5px] text-muted">
                <span aria-hidden="true">[ </span>
                {oldSite.caption}
                <span aria-hidden="true"> ]</span>
              </p>
            </Zoom>
          </RevealItem>
        </Reveal>

        {/* Bento grid */}
        <Reveal className="mt-14 grid gap-5 sm:mt-20 lg:grid-cols-6 lg:gap-6">
          {/* Healing Hands — big tile */}
          <RevealItem as="article" className="card card-hover bg-ink p-5 sm:p-8 lg:col-span-6">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div className="flex flex-col">
                <TileHead n="01" title={hh.title} kind={hh.kind} />
                <p className="display mt-6 text-[clamp(1.7rem,3.2vw,2.6rem)] !leading-[1.08] text-lime">{hh.result}</p>
                <div className="mt-8">
                  <Shot gallery={hhGallery} index={0} sizes="(min-width: 1024px) 480px, 90vw" />
                </div>
                <GalleryButton gallery={hhGallery} className="btn btn-ghost mt-6 self-start">
                  <Images size={17} aria-hidden="true" /> View all results <span className="text-muted">({hhGallery.length})</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </GalleryButton>
              </div>
              <div className="flex items-center justify-center rounded-[20px] bg-[radial-gradient(120%_90%_at_50%_0%,rgba(123,47,247,0.35),transparent_65%)] py-6">
                <div className="flex w-full items-start justify-center gap-4 sm:gap-7">
                  <Zoom gallery={hhGallery} index={phoneIdx(hh.phones[0].src)} className="w-[42%] max-w-[220px]">
                    <PhoneFrame img={hh.phones[0]} rotate={-3} sizes="(min-width: 1024px) 220px, 40vw" />
                  </Zoom>
                  <Zoom gallery={hhGallery} index={phoneIdx(hh.phones[1].src)} className="mt-10 w-[42%] max-w-[220px]">
                    <PhoneFrame img={hh.phones[1]} rotate={3} sizes="(min-width: 1024px) 220px, 40vw" />
                  </Zoom>
                </div>
              </div>
            </div>
          </RevealItem>

          {/* Habzan */}
          <RevealItem as="article" className="card card-hover flex flex-col bg-ink p-5 sm:p-7 lg:col-span-3">
            <TileHead n="02" title={habzan.title} />
            <p className="display mt-4 text-[clamp(1.4rem,2.4vw,1.9rem)] !leading-[1.12] text-lime">{habzan.result}</p>
            <div className="mt-6 grid gap-3">
              <Shot gallery={habzan.gallery} index={0} sizes="(min-width: 1024px) 540px, 90vw" />
              <Shot gallery={habzan.gallery} index={1} sizes="(min-width: 1024px) 540px, 90vw" />
            </div>
          </RevealItem>

          {/* Aqla Connect */}
          <RevealItem as="article" className="card card-hover flex flex-col bg-ink p-5 sm:p-7 lg:col-span-3">
            <TileHead n="03" title={ac.title} />
            <p className="mt-4 text-[16px] leading-relaxed text-fg/85">{ac.result}</p>
            <div className="mt-6 grid flex-1 grid-cols-[0.42fr_0.58fr] items-center gap-4">
              <Zoom gallery={ac.gallery} index={2}>
                <PhoneFrame img={ac.profile} rotate={-3} sizes="(min-width: 1024px) 200px, 38vw" />
              </Zoom>
              <div className="grid gap-3">
                <Shot gallery={ac.gallery} index={0} sizes="(min-width: 1024px) 300px, 50vw" />
                <Shot gallery={ac.gallery} index={1} sizes="(min-width: 1024px) 300px, 50vw" />
              </div>
            </div>
          </RevealItem>

          {/* Google Business Profiles — fanned stack */}
          <RevealItem as="article" className="card card-hover overflow-hidden bg-ink p-5 sm:p-8 lg:col-span-6">
            <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <TileHead n="04" title={gbp.title} />
                <p className="mt-4 max-w-[30rem] text-[16px] leading-relaxed text-fg/85">{gbp.result}</p>
                <GalleryButton gallery={gbp.gallery} className="btn btn-ghost mt-6">
                  <Images size={17} aria-hidden="true" /> View all 4 profiles
                </GalleryButton>
              </div>
              <ul className="relative mx-auto flex h-[300px] w-full max-w-[560px] items-center justify-center sm:h-[360px]">
                {gbp.gallery.map((g, i) => {
                  const rot = [-12, -4, 4, 12][i];
                  const x = [-108, -36, 36, 108][i];
                  return (
                    <li
                      key={g.src}
                      className="absolute w-[46%] max-w-[210px] transition-transform duration-500 hover:z-20 hover:-translate-y-4"
                      style={{ transform: `translateX(${x}%) rotate(${rot}deg)`, zIndex: i }}
                    >
                      <Zoom gallery={gbp.gallery} index={i} className="rounded-2xl border border-white/10 bg-ink/80 p-1.5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.9)]">
                        <div className="shot">
                          <Pic src={g.src} alt={g.alt} sizes="210px" className="h-auto w-full" />
                        </div>
                      </Zoom>
                    </li>
                  );
                })}
              </ul>
            </div>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
