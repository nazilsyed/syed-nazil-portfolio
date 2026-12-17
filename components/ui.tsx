import Image, { type ImageProps } from "next/image";
import meta from "@/content/image-meta.json";
import type { Img } from "@/content/site";

type Meta = { w: number; h: number; blur: string };
const imageMeta = meta as Record<string, Meta>;

export function getMeta(src: string): Meta {
  return imageMeta[src] ?? { w: 1200, h: 800, blur: "" };
}

/** next/image with intrinsic size + blur placeholder looked up from image-meta.json */
export function Pic({
  src,
  alt,
  sizes,
  className,
  priority,
  fill,
  style,
}: { src: string; alt: string; sizes: string } & Pick<ImageProps, "className" | "priority" | "fill" | "style">) {
  const m = getMeta(src);
  const common = {
    src,
    alt,
    sizes,
    className,
    priority,
    style,
    // a tiny pre-blurred image used directly as the placeholder (cheaper than Next's SVG-filter blur)
    placeholder: (m.blur || "empty") as ImageProps["placeholder"],
  };
  return fill ? <Image {...common} fill /> : <Image {...common} width={m.w} height={m.h} />;
}

/** Renders "text with *italic* words" → spans with the .em style */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") ? (
          <strong key={i} className="font-semibold text-fg">
            {p.slice(2, -2)}
          </strong>
        ) : p.startsWith("*") ? (
          <span key={i} className="em">
            {p.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

export function SectionLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`label ${className}`}>
      <span aria-hidden="true">[ </span>
      {children}
      <span aria-hidden="true"> ]</span>
    </p>
  );
}

/** CSS phone frame for tall Instagram screenshots */
export function PhoneFrame({
  img,
  sizes = "(min-width: 1024px) 240px, 45vw",
  className = "",
  rotate = 0,
}: {
  img: Img;
  sizes?: string;
  className?: string;
  rotate?: number;
}) {
  return (
    <div
      className={`relative rounded-[2.2rem] border border-white/15 bg-[#07040c] p-[7px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(0,0,0,0.6)] ${className}`}
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.75rem] bg-black">
        <Pic src={img.src} alt={img.alt} sizes={sizes} fill className="object-cover object-top" />
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[6px] h-[18px] w-[34%] -translate-x-1/2 rounded-full bg-[#07040c]"
        />
      </div>
    </div>
  );
}

/** Minimal browser chrome: three dots + URL bar */
export function BrowserFrame({ url, children, className = "" }: { url: string; children: React.ReactNode; className?: string }) {
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className={`overflow-hidden rounded-[16px] border border-white/10 bg-[#120a1d] ${className}`}>
      <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="flex-1 truncate rounded-full bg-white/[0.06] px-3 py-1 text-center text-[11.5px] text-muted">
          {host}
        </div>
      </div>
      {children}
    </div>
  );
}
