"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SlideFooter } from "./SlideFooter";
import type { SlideDefinition } from "./slides";

const STAGE_WIDTH = 1920;

function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, width] as const;
}

/** A slide drawn on the full 1920 by 1080 stage, then scaled down to fit its container. */
export function StagePreview({ slide, step, className = "" }: { slide: SlideDefinition; step: number; className?: string }) {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  return (
    <div ref={ref} aria-hidden inert className={`relative aspect-video w-full overflow-hidden rounded-xl bg-paper ${className}`}>
      {width > 0 && (
        <div className="stage pointer-events-none absolute top-0 left-0 origin-top-left overflow-hidden bg-paper" style={{ scale: width / STAGE_WIDTH }}>
          <motion.div key={slide.id} className="absolute inset-0" initial="enter" animate="present">
            <slide.Content step={step} />
          </motion.div>
          <SlideFooter slide={slide} step={step} />
          <div className="paper-grain absolute inset-0" />
        </div>
      )}
    </div>
  );
}
