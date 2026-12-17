"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Img } from "@/content/site";
import { Pic } from "./ui";

type Ctx = { open: (items: Img[], index?: number) => void };
const LightboxCtx = createContext<Ctx>({ open: () => {} });
export const useLightbox = () => useContext(LightboxCtx);

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Img[] | null>(null);
  const [index, setIndex] = useState(0);
  const lastFocus = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const open = useCallback((list: Img[], i = 0) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setItems(list);
    setIndex(i);
  }, []);
  const close = useCallback(() => {
    setItems(null);
    requestAnimationFrame(() => lastFocus.current?.focus());
  }, []);
  const go = useCallback(
    (d: number) => setIndex((i) => (items ? (i + d + items.length) % items.length : 0)),
    [items]
  );

  useEffect(() => {
    if (!items) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        // keep focus inside the dialog
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [items, close, go]);

  const current = items?.[index];
  const many = (items?.length ?? 0) > 1;

  return (
    <LightboxCtx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {items && current && (
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            className="fixed inset-0 z-[100] flex flex-col bg-[#05030a]/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.target === e.currentTarget && close()}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current == null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50 && many) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-sm tabular-nums text-muted" aria-live="polite">
                {index + 1} / {items.length}
              </p>
              <button
                data-close
                onClick={close}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-fg hover:bg-white/10"
                aria-label="Close image viewer"
              >
                <X size={20} />
              </button>
            </div>

            <div
              className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-4 sm:px-20"
              onClick={(e) => e.target === e.currentTarget && close()}
            >
              <m.div
                key={current.src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="relative h-full w-full max-w-6xl"
              >
                <Pic src={current.src} alt={current.alt} sizes="100vw" fill className="object-contain" />
              </m.div>

              {many && (
                <>
                  <button
                    onClick={() => go(-1)}
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink/70 text-fg hover:bg-white/10 sm:left-5"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    onClick={() => go(1)}
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink/70 text-fg hover:bg-white/10 sm:right-5"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>
            <p className="mx-auto max-w-3xl px-6 pb-5 text-center text-[13px] text-muted">{current.alt}</p>
          </m.div>
        )}
      </AnimatePresence>
    </LightboxCtx.Provider>
  );
}

/** Wraps any visual in a button that opens the lightbox at `index` of `gallery`. */
export function Zoom({
  gallery,
  index = 0,
  children,
  className = "",
  label,
}: {
  gallery: Img[];
  index?: number;
  children: React.ReactNode;
  className?: string;
  label?: string;
}) {
  const { open } = useLightbox();
  return (
    <button
      type="button"
      onClick={() => open(gallery, index)}
      aria-label={label ?? `View full size: ${gallery[index]?.alt}`}
      className={`block w-full cursor-zoom-in text-left ${className}`}
    >
      {children}
    </button>
  );
}

/** Text button that opens a whole gallery */
export function GalleryButton({ gallery, children, className = "" }: { gallery: Img[]; children: React.ReactNode; className?: string }) {
  const { open } = useLightbox();
  return (
    <button type="button" onClick={() => open(gallery, 0)} className={className}>
      {children}
    </button>
  );
}
