"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PortfolioItem } from "./content";

const AUTOPLAY_MS = 4000;
const TOUCH_PAUSE_MS = 6000;

/** كاروسيل المشروع: سحب باللمس، أسهم على الكمبيوتر، نقاط، ودوران تلقائي وهو ظاهر على الشاشة. */
export function Gallery({ item, delay = 0 }: { item: PortfolioItem; delay?: number }) {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [active, setActive] = useState(0);
  const count = item.images.length;

  const current = () => {
    const t = track.current;
    return t ? Math.round(t.scrollLeft / Math.max(1, t.clientWidth)) : 0;
  };
  const go = (index: number) => {
    const t = track.current;
    if (!t) return;
    t.scrollTo({ left: ((index + count) % count) * t.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    const t = track.current;
    if (!t || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false;
    let interval: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.4 });
    observer.observe(t);
    const start = setTimeout(() => {
      interval = setInterval(() => {
        if (paused.current || !visible || document.hidden) return;
        const next = (Math.round(t.scrollLeft / Math.max(1, t.clientWidth)) + 1) % count;
        t.scrollTo({ left: next * t.clientWidth, behavior: "smooth" });
      }, AUTOPLAY_MS);
    }, delay);

    return () => {
      observer.disconnect();
      clearTimeout(start);
      clearInterval(interval);
      clearTimeout(resumeTimer.current);
    };
  }, [count, delay]);

  return (
    <div
      className="tqp-gal"
      onMouseEnter={() => { paused.current = true; }}
      onMouseLeave={() => { paused.current = false; }}
      onTouchStart={() => { clearTimeout(resumeTimer.current); paused.current = true; }}
      onTouchEnd={() => { resumeTimer.current = setTimeout(() => { paused.current = false; }, TOUCH_PAUSE_MS); }}
    >
      <div
        ref={track}
        className="tqp-track"
        dir="ltr"
        role="region"
        aria-label={`صور مشروع ${item.name}`}
        onScroll={() => setActive(current())}
      >
        {item.images.map((file, i) => (
          <Image
            key={file}
            src={`/packages/portfolio/${file}`}
            alt={`${item.name} — ${i + 1}`}
            width={1400}
            height={875}
            sizes="(min-width: 1000px) 345px, (min-width: 640px) 50vw, 100vw"
            className={item.fit === "contain" ? "tqp-contain" : undefined}
          />
        ))}
      </div>
      {count > 1 && (
        <>
          <button type="button" className="tqp-arr tqp-prev" aria-label="الصورة السابقة" onClick={() => go(current() - 1)}>
            <Chevron d="M15 6l-6 6 6 6" />
          </button>
          <button type="button" className="tqp-arr tqp-next" aria-label="الصورة التالية" onClick={() => go(current() + 1)}>
            <Chevron d="M9 6l6 6-6 6" />
          </button>
          <div className="tqp-dots" dir="ltr">
            {item.images.map((file, i) => (
              <button
                key={file}
                type="button"
                aria-label={`عرض الصورة ${i + 1}`}
                className={i === active ? "tqp-on" : undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Chevron({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
