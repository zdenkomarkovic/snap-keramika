"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export interface LightboxItem {
  src: string;
  caption: string;
  category?: string;
}

/**
 * Pregled slika preko celog ekrana.
 * Mobilni: prevlačenje levo/desno menja sliku, prevlačenje nadole zatvara.
 * Desktop: strelice na ekranu i tastaturi, Esc zatvara.
 */
export function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: LightboxItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const start = useRef<{ x: number; y: number; axis: "x" | "y" | null } | null>(
    null,
  );
  const n = items.length;

  const step = useCallback(
    (d: number) => onIndex((index + d + n) % n),
    [index, n, onIndex],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, step]);

  const item = items[index];
  const next = items[(index + 1) % n];
  const prev = items[(index - 1 + n) % n];
  if (!item) return null;

  const onPointerDown = (e: React.PointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY, axis: null };
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = start.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (!s.axis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      s.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (s.axis === "x") setDrag({ x: dx, y: 0 });
    if (s.axis === "y") setDrag({ x: 0, y: Math.max(0, dy) });
  };
  const onPointerUp = () => {
    const s = start.current;
    start.current = null;
    setDragging(false);
    if (s?.axis === "x" && Math.abs(drag.x) > 60 && n > 1) {
      step(drag.x < 0 ? 1 : -1);
    } else if (s?.axis === "y" && drag.y > 110) {
      onClose();
    }
    setDrag({ x: 0, y: 0 });
  };

  const fade = Math.max(0.35, 1 - drag.y / 400);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      className="fixed inset-0 z-[60] flex items-center justify-center"
      style={{ backgroundColor: `rgba(19,33,59,${0.96 * fade})` }}
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
        aria-label="Zatvori"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
      >
        ×
      </button>
      {n > 1 && (
        <>
          <button
            className="absolute left-3 z-10 hidden h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20 md:left-8 md:grid"
            aria-label="Prethodna"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
          >
            ‹
          </button>
          <button
            className="absolute right-3 z-10 hidden h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20 md:right-8 md:grid"
            aria-label="Sledeća"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
          >
            ›
          </button>
        </>
      )}

      <div
        className="relative h-[80vh] w-full max-w-5xl cursor-grab select-none active:cursor-grabbing"
        style={{
          touchAction: "none",
          transform: `translate(${drag.x}px, ${drag.y}px)`,
          transition: dragging ? "none" : "transform 0.25s ease-out",
        }}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <Image
          key={item.src}
          src={item.src}
          alt={item.caption}
          fill
          sizes="100vw"
          draggable={false}
          priority
          className="pointer-events-none object-contain"
        />
      </div>

      {/* Preload susednih slika da svajp bude bez čekanja */}
      <div className="hidden" aria-hidden>
        {[next, prev].map(
          (p) =>
            p && (
              <Image key={p.src} src={p.src} alt="" width={10} height={10} sizes="100vw" />
            ),
        )}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-sm text-white/75">
        <p>{item.caption}</p>
        <p className="mt-1 text-xs text-white/50">
          {item.category ? `${item.category} · ` : ""}
          {index + 1} / {n}
          <span className="md:hidden"> · prevucite prstom</span>
        </p>
      </div>
    </div>
  );
}
