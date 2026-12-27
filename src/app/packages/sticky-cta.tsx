"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** الزر الثابت على الموبايل: بيختفي أول ما فوتر الموقع يظهر. */
export function StickyCta({ children }: { children: ReactNode }) {
  const bar = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const footer = bar.current?.closest("main")?.nextElementSibling;
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={bar} className={hidden ? "tqp-sticky tqp-gone" : "tqp-sticky"}>
      {children}
    </div>
  );
}
