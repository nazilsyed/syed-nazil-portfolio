import { ArrowUpRight } from "lucide-react";
import { websites, isPlaceholder, type Website } from "@/content/site";
import { BrowserFrame, Pic, Rich, SectionLabel } from "./ui";
import { Reveal, RevealItem } from "./motion";

function SiteCard({ s }: { s: Website }) {
  const host = s.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const missingDesc = isPlaceholder(s.description);
  return (
    <article className="card card-hover group flex flex-col p-4 sm:p-6">
      <div className="relative pb-10 pr-10 sm:pb-12 sm:pr-14">
        <BrowserFrame url={s.url}>
          <div className="relative aspect-[16/10] overflow-hidden bg-ink-3">
            {s.desktop ? (
              <Pic
                src={s.desktop}
                alt={`${s.name} website — full homepage on desktop`}
                sizes="(min-width: 1024px) 560px, 90vw"
                fill
                className="site-scroll object-cover"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center pr-[18%] bg-[radial-gradient(circle_at_30%_20%,rgba(123,47,247,0.45),transparent_60%)]">
                <div className="text-center">
                  <p className="display text-[clamp(1.6rem,3vw,2.4rem)]">{s.name}</p>
                  <p className="mt-2 text-[13px] text-muted">{host}</p>
                </div>
              </div>
            )}
          </div>
        </BrowserFrame>

        {/* mobile shot in a phone frame overlapping bottom-right */}
        <div className="absolute bottom-0 right-0 w-[26%] min-w-[84px] max-w-[132px] rotate-[3deg] rounded-[1.4rem] border border-white/15 bg-[#07040c] p-[5px] shadow-[0_24px_50px_-18px_rgba(0,0,0,0.9)]">
          <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.1rem] bg-ink-3">
            {s.mobile ? (
              <Pic src={s.mobile} alt={`${s.name} website on a phone`} sizes="132px" fill className="object-cover object-top" />
            ) : (
              <div className="absolute inset-0 bg-[linear-gradient(160deg,#4B12A8,#140B22)]" />
            )}
            <span aria-hidden="true" className="absolute left-1/2 top-[5px] h-[10px] w-[34%] -translate-x-1/2 rounded-full bg-[#07040c]" />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em]">{s.name}</h3>
          <p className={`mt-1 text-[14.5px] ${missingDesc ? "font-mono text-[13px] text-lime/70" : "text-muted"}`}>{s.description}</p>
          <span className="chip mt-3">{s.stack}</span>
        </div>
        <a
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost shrink-0 !px-5 !py-3 !text-[14px]"
          aria-label={`${websites.visit}: ${s.name} (opens in a new tab)`}
        >
          {websites.visit} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function Websites() {
  const m = websites.maintaining;
  return (
    <section id="websites" className="py-24 sm:py-32">
      <div className="container-site">
        <Reveal>
          <RevealItem>
            <SectionLabel>{websites.label}</SectionLabel>
          </RevealItem>
          <RevealItem as="h2" className="display mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.6rem)]">
            <Rich text={websites.title} />
          </RevealItem>
        </Reveal>

        <Reveal className="mt-14 grid gap-6 sm:mt-20 lg:grid-cols-2 lg:gap-8">
          {websites.sites.map((s) => (
            <RevealItem key={s.url}>
              <SiteCard s={s} />
            </RevealItem>
          ))}
        </Reveal>

        <Reveal className="mt-10 rounded-card border border-line bg-ink-2 p-6 sm:p-8">
          <RevealItem className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <h3 className="font-display text-[26px] font-semibold tracking-[-0.02em]">{m.title}</h3>
              <p className="mt-2 text-[15px] text-muted">{m.caption}</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {m.groups.map((g) => (
                <div key={g.platform}>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-purple-light">{g.platform}</p>
                  <ul className="mt-3 space-y-2">
                    {g.sites.map((d) => (
                      <li key={d}>
                        <a
                          href={`https://${d}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/l inline-flex items-center gap-1.5 text-[16px] text-fg/90 hover:text-lime"
                        >
                          {d}
                          <ArrowUpRight size={14} className="opacity-50 transition group-hover/l:opacity-100" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
