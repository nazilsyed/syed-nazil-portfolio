import {
  ArrowUp,
  Download,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  MonitorSmartphone,
  Search,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { contact, cta, experience, footer, hero, isPlaceholder, nav, recognition, services, whatsappHref } from "@/content/site";
import { Pic, Rich, SectionLabel } from "./ui";
import { Zoom } from "./lightbox";
import { Reveal, RevealItem } from "./motion";

type IconProps = { size?: number; "aria-hidden"?: boolean | "true" };
const Instagram = ({ size = 17 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);
const Linkedin = ({ size = 17 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.64-1.6-2.64-1.62 0-1.86 1.26-1.86 2.56v4.91h-4v-11Z" />
  </svg>
);

const ICONS: Record<string, LucideIcon> = { Megaphone, Search, Users, MonitorSmartphone, MapPin, UserRound };

/** Highlights any [[PLACEHOLDER]] inside a string so it's easy to spot */
const PH = ({ v }: { v: string }) => (
  <>
    {v.split(/(\[\[[^\]]+\]\])/g).map((part, i) =>
      part.startsWith("[[") ? (
        <span key={i} className="font-mono text-[0.85em] text-lime/70">
          {part}
        </span>
      ) : (
        <span key={i}>{part}</span>
      )
    )}
  </>
);

export function Experience() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <RevealItem>
            <SectionLabel>{experience.label}</SectionLabel>
          </RevealItem>
          <RevealItem as="h2" className="display mt-6 text-[clamp(2.4rem,5vw,4.2rem)]">
            <Rich text={experience.title} />
          </RevealItem>
        </Reveal>
        <Reveal as="ul" className="relative border-l border-white/10 pl-8 sm:pl-10">
          {experience.items.map((x, i) => (
            <RevealItem as="li" key={x.company} className={`relative ${i > 0 ? "mt-12" : ""}`}>
              <span
                aria-hidden="true"
                className={`absolute -left-[38px] top-2 h-3.5 w-3.5 rounded-full border-2 sm:-left-[46px] ${
                  i === 0 ? "border-lime bg-lime shadow-[0_0_0_6px_rgba(198,255,61,0.15)]" : "border-purple-light bg-ink"
                }`}
              />
              <p className="text-[13.5px] font-medium text-muted">
                <PH v={x.period} />
              </p>
              <h3 className="mt-2 font-display text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.02em]">{x.company}</h3>
              <p className="mt-1 text-[16px] font-medium text-purple-light">{x.role}</p>
              <p className="mt-3 max-w-[32rem] text-[16px] leading-relaxed text-fg/80">{x.summary}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-ink-2 py-24 sm:py-32">
      <div className="container-site">
        <Reveal>
          <RevealItem>
            <SectionLabel>{services.label}</SectionLabel>
          </RevealItem>
          <RevealItem as="h2" className="display mt-6 text-[clamp(2.4rem,5.4vw,4.6rem)]">
            <Rich text={services.title} />
          </RevealItem>
        </Reveal>
        <Reveal as="ul" className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.items.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Megaphone;
            return (
              <RevealItem as="li" key={s.title} className="card card-hover bg-ink p-7 sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-purple-deep to-purple-light text-white">
                    <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="font-display text-[14px] font-semibold text-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-[24px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{s.text}</p>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

export function Recognition() {
  const gallery = recognition.items.map((r) => r.image);
  return (
    <section className="py-24 sm:py-32">
      <div className="container-site">
        <Reveal>
          <RevealItem>
            <SectionLabel>{recognition.label}</SectionLabel>
          </RevealItem>
        </Reveal>
        <Reveal className="mt-10 grid gap-6 md:grid-cols-2">
          {recognition.items.map((r, i) => (
            <RevealItem as="article" key={r.title} className="card card-hover flex flex-col p-5 sm:p-7">
              <Zoom gallery={gallery} index={i} className="flex flex-1 items-center justify-center rounded-2xl border border-white/[0.06] bg-[radial-gradient(100%_80%_at_50%_0%,rgba(123,47,247,0.28),rgba(11,6,18,0.6))] p-5 sm:p-8">
                <div className="shot max-w-[340px] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)]">
                  <Pic src={r.image.src} alt={r.image.alt} sizes="340px" className="h-auto w-full" />
                </div>
              </Zoom>
              <div className="mt-6">
                <h3 className="font-display text-[clamp(1.4rem,2.4vw,1.8rem)] font-semibold leading-tight tracking-[-0.02em]">{r.title}</h3>
                <p className="mt-1 text-[15px] text-lime">{r.org}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  const links = [
    { href: contact.email ? `mailto:${contact.email}` : "", label: cta.email, Icon: Mail, value: contact.email },
    { href: contact.linkedin, label: cta.linkedin, Icon: Linkedin, value: contact.linkedin },
    { href: contact.instagram, label: cta.instagram, Icon: Instagram, value: contact.instagram },
  ];
  const showCv = !isPlaceholder(contact.cv);
  return (
    <section id="contact" className="relative isolate overflow-hidden py-28 sm:py-40">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Pic src={hero.silk} alt="" sizes="100vw" fill className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0B0612_0%,rgba(11,6,18,0.55)_35%,rgba(11,6,18,0.55)_65%,#0B0612_100%)]" />
      </div>
      <Reveal className="container-site text-center">
        <RevealItem>
          <SectionLabel>contact</SectionLabel>
        </RevealItem>
        <RevealItem as="h2" className="display mx-auto mt-6 max-w-5xl text-[clamp(3.2rem,10vw,8.5rem)]">
          <Rich text={cta.title} />
        </RevealItem>
        <RevealItem as="p" className="mx-auto mt-7 max-w-xl text-[18px] text-fg/85">
          {cta.sub}
        </RevealItem>
        <RevealItem className="mt-10 flex flex-col items-center gap-4">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-lime !px-8 !py-4 !text-[16px]">
            <MessageCircle size={19} aria-hidden="true" /> {cta.whatsapp}
          </a>
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {links.map(({ href, label, Icon, value }) => (
              <li key={label}>
                <a
                  href={href}
                  target={label === cta.email ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="btn btn-ghost bg-ink/40 backdrop-blur"
                  title={isPlaceholder(value) ? `Placeholder: ${value}` : undefined}
                >
                  <Icon size={17} aria-hidden="true" /> {label}
                </a>
              </li>
            ))}
            {showCv && (
              <li>
                <a href={contact.cv} download className="btn btn-ghost bg-ink/40 backdrop-blur">
                  <Download size={17} aria-hidden="true" /> {cta.cv}
                </a>
              </li>
            )}
          </ul>
        </RevealItem>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-site flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[14px] text-muted">{footer.copyright}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-fg/75">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-lime">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#top" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-fg hover:text-lime">
          {footer.backToTop} <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
