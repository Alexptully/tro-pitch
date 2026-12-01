"use client";

import { motion, type Variants } from "motion/react";
import { asset } from "@/lib/asset";

const renders = {
  events: {
    src: "/renders/tro-band.png",
    alt: "The trO event band: a maroon wristband with three status lights, the trO logo and a button",
  },
  personal: {
    src: "/renders/tro-personal.png",
    alt: "The trO Personal band: a thin, dark wristband with no logo, one small gold light and a faint seam where you press",
  },
};

export type BandModel = keyof typeof renders;

type BandRenderProps = { className?: string; variants?: Variants; alt?: string; model?: BandModel };

/**
 * Band renders on transparent backgrounds. The event band comes from our original Figma; the Personal band is
 * modeled and rendered in Blender by scripts/renders/personal_band.py.
 */
export function BandRender({ className = "", variants, alt, model = "events" }: BandRenderProps) {
  const render = renders[model];
  return (
    <motion.img src={asset(render.src)} alt={alt ?? render.alt} draggable={false} variants={variants} className={`pointer-events-none select-none ${className}`} />
  );
}
