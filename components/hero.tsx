import { ArrowDown, ArrowUpRight } from "lucide-react";
import { hero, brands, whatsappHref } from "@/content/site";
import { Pic, Rich, SectionLabel } from "./ui";
import { CountUp } from "./motion";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-[72px]">
      {/* darkened silk backdrop */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Pic src={hero.silk} alt="" sizes="100vw" fill priority className="object-cover opacity-[0.22]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,transparent_0%,#0B0612_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="container-site grid items-center gap-12 pb-14 pt-10 sm:pt-16 lg:grid-cols-[1.35fr_0.65fr] lg:gap-10 lg:pb-20 lg:pt-20">
        <div>
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="display mt-6 text-[clamp(3rem,7.4vw,6rem)]">
            <span className="block">{hero.headlineLine1}</span>{" "}
            <span className="block">
              <Rich text={hero.headlineLine2} />
            </span>
          </h1>
          <p className="mt-7 max-w-[36rem] text-[17px] leading-relaxed text-muted sm:text-[18px]">{hero.sub}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-lime">
              {hero.primaryCta} <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              {hero.secondaryCta} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
          <div aria-hidden="true" className="pointer-events-none absolute -left-[45%] -top-[18%] w-[190%] opacity-40 mix-blend-screen">
            <Pic src={hero.waves} alt="" sizes="(min-width: 1024px) 760px, 100vw" priority className="h-auto w-full" />
          </div>
          <div className="relative overflow-hidden rounded-card border border-white/10 shadow-[0_40px_80px_-30px_rgba(123,47,247,0.55)]">
            <Pic
              src={hero.portrait.src}
              alt={hero.portrait.alt}
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 420px, 90vw"
              priority
              className="h-auto w-full"
            />
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 backdrop-blur-md">
              <div>
                <p className="font-display text-[17px] font-semibold leading-tight">Syed Nazil</p>
                <p className="text-[12.5px] text-muted">Meta Ads · Social · Websites</p>
              </div>
              <span className="rounded-full bg-lime/15 px-2.5 py-1 text-[11.5px] font-semibold text-lime">IN · GCC</span>
            </div>
          </div>
        </div>
      </div>

      <BrandMarquee />

      {/* KPI strip — the most important part of the page */}
      <div className="container-site pb-16 pt-12 lg:pb-24 lg:pt-16">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line lg:grid-cols-4">
          {hero.kpis.map((k) => (
            <li key={k.label} className="bg-ink-2 px-5 py-7 sm:px-7 sm:py-9">
              <p className="display text-[clamp(2.4rem,5.4vw,4.4rem)] text-lime">
                <CountUp value={k.value} decimals={k.decimals} prefix={k.prefix} suffix={k.suffix} />
              </p>
              <p className="mt-3 text-[14.5px] font-medium leading-snug text-fg">{k.label}</p>
              <p className="mt-1 text-[12.5px] text-muted">{k.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BrandMarquee() {
  const row = [...brands, ...brands];
  return (
    <section aria-label="Brands I've worked with" className="border-y border-line bg-ink-2/80 py-7 backdrop-blur-sm sm:py-9">
      <p className="label container-site mb-5">
        <span aria-hidden="true">[ </span>brands i&apos;ve worked with<span aria-hidden="true"> ]</span>
      </p>
      <ul className="sr-only">
        {brands.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-hidden="true">
        <div className="marquee-track flex w-max animate-marquee items-center will-change-transform">
          {row.map((b, i) => (
            <span key={i} className="flex items-center whitespace-nowrap">
              <span className="marquee-word px-6 font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold tracking-[-0.02em] transition-colors duration-300 hover:text-fg/90 sm:px-8">
                {b}
              </span>
              <span className="text-[22px] text-purple-light">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
