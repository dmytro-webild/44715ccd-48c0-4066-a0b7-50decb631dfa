import { useEffect, useRef } from "react";
import { useFullBleed } from "@/components/kit/useFullBleed";

export type GalleryItem = {
  title: string;
  category?: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
};

export type CenterSwellGalleryProps = {
  items: GalleryItem[];
  label?: string;
  title?: string;
  ariaLabel?: string;
  className?: string;
};

type Tile = { el: HTMLElement; left: number; width: number; key: string };

const PACE = 1.2;

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);

export default function CenterSwellGallery({
  items,
  label,
  title,
  ariaLabel = "Gallery",
  className = "",
}: CenterSwellGalleryProps) {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const outerRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const sticky = stickyRef.current;
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!outer || !sticky || !scroller || !track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let tiles: Tile[] = [];
    let startSL = 0;
    let range = 1;
    let visual = 0;
    let raf = 0;

    const measure = () => {
      tiles = [...track.querySelectorAll<HTMLElement>("[data-tile]")].map((el) => ({
        el,
        left: el.offsetLeft + (el.offsetParent === track ? 0 : (el.offsetParent as HTMLElement).offsetLeft),
        width: el.offsetWidth,
        key: "",
      }));
      if (tiles.length === 0) return;
      const first = tiles[items.length];
      const final = tiles[items.length * 2 - 1];
      if (!first || !final) return;
      const half = window.innerWidth / 2;
      startSL = first.left + first.width / 2 - half;
      range = Math.max(final.left + final.width / 2 - half - startSL, 1);
      outer.style.height = `${sticky.offsetHeight + range * PACE}px`;
    };

    const paint = () => {
      const W = window.innerWidth;
      const reach = W * 0.55;
      const still = reduce.matches;
      for (const t of tiles) {
        const center = t.left + t.width / 2 - visual;
        const travel = clamp((W / 2 - center) / reach, -1, 1);
        const dist = Math.min(Math.abs(center - W / 2) / reach, 1);
        const scale = still ? 1 : 1 + 0.18 * (1 + Math.cos(dist * Math.PI));
        const shown = still ? Number(Math.abs(travel) < 0.45) : 1 - clamp(Math.abs(travel) / 0.55, 0, 1);
        const key = `${scale.toFixed(4)}|${(still ? 0 : travel).toFixed(4)}|${shown.toFixed(3)}`;
        if (key === t.key) continue;
        t.key = key;
        t.el.style.setProperty("--swell", scale.toFixed(4));
        t.el.style.setProperty("--swell-travel", (still ? 0 : travel).toFixed(4));
        t.el.style.setProperty("--swell-label", shown.toFixed(3));
      }
    };

    const frame = () => {
      raf = 0;
      visual = scroller.scrollLeft;
      paint();
    };

    const schedule = () => {
      if (!raf && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      const p = clamp(-outer.getBoundingClientRect().top / (range * PACE), 0, 1);
      scroller.scrollLeft = startSL + p * range;
      schedule();
    };

    const place = () => {
      measure();
      scroller.scrollLeft = startSL;
      sync();
      visual = scroller.scrollLeft;
      tiles.forEach((t) => (t.key = ""));
      paint();
    };

    place();
    const ro = new ResizeObserver(place);
    ro.observe(sticky);
    window.addEventListener("scroll", sync, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    reduce.addEventListener("change", place);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", sync);
      document.removeEventListener("visibilitychange", schedule);
      reduce.removeEventListener("change", place);
    };
  }, [items.length]);

  if (!items.length) return null;

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none overflow-x-hidden">
      <section ref={outerRef} aria-label={ariaLabel} className={`relative w-full text-foreground ${className}`}>
        <div ref={stickyRef} className="sticky top-0 flex h-svh w-full flex-col justify-between overflow-hidden py-8 lg:py-12">
          {/* Section Header */}
          {(label || title) && (
            <div className="w-[var(--container)] mx-auto px-[var(--gutter)] pt-2 pb-2 z-20 shrink-0">
              <div className="flex flex-col gap-2">
                {label && (
                  <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/70">
                    {label}
                  </p>
                )}
                {title && (
                  <h2 className="font-sans text-[length:var(--text-h2)] font-normal tracking-[-0.045em] leading-none text-foreground text-balance">
                    {title}
                  </h2>
                )}
              </div>
            </div>
          )}

          {/* Scrolling Gallery Track */}
          <div ref={scrollerRef} className="relative w-full flex-1 overflow-hidden flex items-center">
            <div ref={trackRef} className="relative flex h-full w-[max-content] items-center">
              {[0, 1, 2].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy !== 1 || undefined}
                  inert={copy !== 1}
                  className="relative flex h-full flex-none items-center gap-[3.5rem] pr-[3.5rem] will-change-transform md:gap-[5rem] md:pr-[5rem] lg:gap-[7rem] lg:pr-[7rem]"
                >
                  {items.map((item, i) => {
                    const tileClass =
                      "relative block aspect-[4/3] h-[min(38svh,320px)] md:h-[min(44svh,400px)] lg:h-[min(48svh,480px)] flex-none [scale:var(--swell,1)] transition-transform duration-75 ease-out";
                    return (
                      <div key={i} data-tile className={tileClass}>
                        <div className="group relative h-full w-full overflow-hidden rounded-[var(--radius-image,0)] border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] bg-[var(--card)] shadow-2xl">
                          <img
                            src={item.imageSrc}
                            alt={item.imageAlt ?? item.title}
                            draggable={false}
                            decoding="async"
                            loading={i < 3 ? "eager" : "lazy"}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        {/* Title & Details sliding out below growing photo */}
                        <div className="pointer-events-none absolute left-1/2 top-full z-10 mt-5 flex w-max max-w-[min(85vw,360px)] -translate-x-1/2 flex-col items-center text-center opacity-[var(--swell-label,0)] [transform:translate(-50%,calc(var(--swell-travel,-1)*(100%_+_1.25rem)))] transition-opacity duration-200">
                          <h3 className="font-sans text-[length:var(--text-h3)] font-medium tracking-[-0.02em] text-foreground">
                            {item.title}
                          </h3>
                          {item.category && (
                            <p className="mt-1 font-mono text-[length:var(--text-label)] uppercase tracking-wider text-[var(--accent)]">
                              {item.category}
                            </p>
                          )}
                          {item.description && (
                            <p className="mt-1.5 text-[length:var(--text-small)] leading-relaxed text-muted-foreground whitespace-normal text-balance">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom spacing buffer */}
          <div className="h-4 shrink-0" />
        </div>
      </section>
    </div>
  );
}
