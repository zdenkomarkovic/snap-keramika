"use client";

import { useRef, useState } from "react";
import type { VideoItem } from "@/lib/site";

/**
 * Video sa posterom i play dugmetom. Ništa se ne učitava niti pokreće
 * dok posetilac ne klikne, a istovremeno se igra samo jedan video.
 */
export function VideoTile({ v, fill = false }: { v: VideoItem; fill?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const ratio = v.width / v.height;

  const play = () => {
    // zaustavi sve ostale videe na stranici
    document.querySelectorAll("video").forEach((el) => {
      if (el !== ref.current) el.pause();
    });
    setStarted(true);
    void ref.current?.play();
  };

  return (
    <div
      className={`overflow-hidden bg-black ${fill ? "absolute inset-0 rounded-[2rem]" : "relative rounded-2xl"}`}
      style={
        fill
          ? undefined
          : {
              flexGrow: ratio * 100,
              flexBasis: `calc(var(--row-h) * ${ratio.toFixed(4)})`,
              minWidth: `calc(var(--row-h) * ${(ratio * 0.6).toFixed(4)})`,
            }
      }
    >
      {!fill && <div style={{ paddingBottom: `${100 / ratio}%` }} />}
      <video
        ref={ref}
        src={v.src}
        poster={v.poster}
        playsInline
        preload="none"
        controls={started}
        aria-label="Video"
        className="absolute inset-0 h-full w-full object-cover"
        onEnded={() => setStarted(false)}
      />
      {!started && (
        <button
          type="button"
          onClick={play}
          aria-label="Pokreni video"
          className="group absolute inset-0 grid place-items-center bg-black/10 transition-colors hover:bg-black/25"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-paper/95 shadow-xl transition-transform group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-terra" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
