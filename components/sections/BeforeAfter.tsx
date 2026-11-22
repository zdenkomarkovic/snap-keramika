"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Klizač "pre i posle". Radi prevlačenjem (miš/prst) i tastaturom (← →),
 * jer je ispod nevidljiv <input type="range"> koji upravlja položajem.
 */
export function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);

  return (
    <div className="relative aspect-[2000/1091] w-full select-none overflow-hidden rounded-[2rem] bg-cream shadow-2xl">
      {/* POSLE (pozadina) */}
      <Image
        src={after}
        alt={afterAlt}
        fill
        sizes="(min-width:1280px) 1100px, 100vw"
        className="object-cover"
      />
      {/* PRE (sečeno do klizača) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={before}
          alt={beforeAlt}
          fill
          sizes="(min-width:1280px) 1100px, 100vw"
          className="object-cover"
        />
      </div>

      <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-ink/75 px-4 py-1.5 text-xs font-bold tracking-widest text-white uppercase backdrop-blur">
        Pre
      </span>
      <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-terra px-4 py-1.5 text-xs font-bold tracking-widest text-white uppercase">
        Posle
      </span>

      {/* Linija i ručka */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,.4)]"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-cobalt text-white shadow-xl">
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
            <path d="M8 5 1 12l7 7V5Zm8 0v14l7-7-7-7Z" />
          </svg>
        </span>
      </div>

      {!touched && (
        <span className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-paper/95 px-5 py-2 text-sm font-semibold text-ink shadow-lg">
          ← Prevucite klizač →
        </span>
      )}

      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={pos}
        aria-label="Klizač pre i posle: povucite da uporedite"
        onChange={(e) => {
          setPos(Number(e.target.value));
          setTouched(true);
        }}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        style={{ touchAction: "pan-y" }}
      />
    </div>
  );
}
