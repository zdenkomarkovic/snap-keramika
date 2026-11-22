"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "./Lightbox";

/** Mreža slika usluge: klik otvara pregled preko celog ekrana (svajp na telefonu). */
export function ClickableImages({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const items = images.map((src, i) => ({
    src,
    caption: `${title}, primer ${i + 1}`,
  }));

  return (
    <>
      <div className="grid grid-cols-2 gap-4 lg:col-span-3">
        {items.map((it, i) => (
          <button
            key={it.src}
            onClick={() => setActive(i)}
            aria-label={`Uvećaj: ${it.caption}`}
            className={`group relative overflow-hidden rounded-3xl bg-cream ${i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"}`}
          >
            <Image
              src={it.src}
              alt={it.caption}
              fill
              priority={i === 0}
              sizes={i === 0 ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 30vw, 50vw"}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </button>
        ))}
      </div>
      {active !== null && (
        <Lightbox
          items={items}
          index={active}
          onIndex={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </>
  );
}
