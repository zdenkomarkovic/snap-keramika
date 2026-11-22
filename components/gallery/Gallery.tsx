"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { Lightbox } from "./Lightbox";
import { GALLERY, GALLERY_CATEGORIES, type Category } from "@/lib/site";
import { cn } from "@/lib/utils";

type Filter = "Sve" | Category;

export function Gallery({
  limit,
  pageSize,
}: {
  /** Samo prvih N slika (početna), bez paginacije. */
  limit?: number;
  /** Broj slika po strani; uključuje paginaciju. */
  pageSize?: number;
}) {
  const [filter, setFilter] = useState<Filter>("Sve");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const all = useMemo(
    () => (filter === "Sve" ? GALLERY : GALLERY.filter((g) => g.category === filter)),
    [filter],
  );

  // Na početnoj: za "Sve" mešamo kategorije (po 1-2 iz svake) umesto prvih N.
  const items = useMemo(() => {
    if (!limit) return all;
    if (filter !== "Sve") return all.slice(0, limit);
    const picked: typeof all = [];
    for (let round = 0; picked.length < limit && round < 3; round++) {
      for (const c of GALLERY_CATEGORIES) {
        const it = GALLERY.filter((g) => g.category === c)[round];
        if (it && picked.length < limit) picked.push(it);
      }
    }
    return picked;
  }, [all, filter, limit]);

  const tabs: Filter[] = ["Sve", ...GALLERY_CATEGORIES];

  const pages = pageSize ? Math.max(1, Math.ceil(items.length / pageSize)) : 1;
  const current = Math.min(page, pages);
  const offset = pageSize ? (current - 1) * pageSize : 0;
  const visible = pageSize ? items.slice(offset, offset + pageSize) : items;

  const goTo = (p: number) => {
    setPage(p);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={top} className="scroll-mt-28">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter galerije"
      >
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={filter === t}
            onClick={() => {
              setFilter(t);
              setPage(1);
            }}
            className={cn(
              "rounded-full border px-5 py-2 text-sm font-semibold transition-colors",
              filter === t
                ? "border-cobalt bg-cobalt text-white"
                : "border-line bg-paper text-ink hover:border-cobalt hover:text-cobalt",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {visible.map((g, i) => (
          <li key={g.src}>
            <button
              onClick={() => setActive(offset + i)}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cream"
              aria-label={`Uvećaj: ${g.caption}`}
            >
              <Image
                src={g.src}
                alt={g.caption}
                fill
                sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-12 text-left text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="block text-[0.65rem] tracking-widest text-ochre uppercase">
                  {g.category}
                </span>
                {g.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {pageSize && pages > 1 && (
        <nav
          aria-label="Paginacija galerije"
          className="mt-12 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            onClick={() => goTo(current - 1)}
            disabled={current === 1}
            aria-label="Prethodna strana"
            className="grid h-11 min-w-11 place-items-center rounded-full border border-line bg-paper px-4 text-sm font-semibold hover:border-cobalt hover:text-cobalt disabled:pointer-events-none disabled:opacity-40"
          >
            ← Prethodna
          </button>
          {Array.from({ length: pages }, (_, k) => k + 1).map((n) => (
            <button
              key={n}
              onClick={() => goTo(n)}
              aria-label={`Strana ${n}`}
              aria-current={n === current ? "page" : undefined}
              className={cn(
                "grid h-11 w-11 place-items-center rounded-full border text-sm font-semibold transition-colors",
                n === current
                  ? "border-cobalt bg-cobalt text-white"
                  : "border-line bg-paper hover:border-cobalt hover:text-cobalt",
              )}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => goTo(current + 1)}
            disabled={current === pages}
            aria-label="Sledeća strana"
            className="grid h-11 min-w-11 place-items-center rounded-full border border-line bg-paper px-4 text-sm font-semibold hover:border-cobalt hover:text-cobalt disabled:pointer-events-none disabled:opacity-40"
          >
            Sledeća →
          </button>
          <p className="basis-full text-center text-sm text-ink-soft">
            Prikazano {offset + 1}–{Math.min(offset + (pageSize ?? 0), items.length)} od {items.length} slika
          </p>
        </nav>
      )}

      {active !== null && (
        <Lightbox
          items={items}
          index={active}
          onIndex={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </div>
  );
}
