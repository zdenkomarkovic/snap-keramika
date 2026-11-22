"use client";

import { useState } from "react";

const COLORS = [
  "#1d4f9c", "#e3a72c", "#c4602f",
  "#0f2c5c", "#f3ead8", "#1d4f9c",
  "#c4602f", "#1d4f9c", "#e3a72c",
];

const STEPS = [
  {
    t: "Okrenite pločice na poleđinu",
    d: "Na poleđini svake pločice nalazi se oznaka: broj reda i redni broj u njemu.",
  },
  {
    t: "Složite po redovima",
    d: "Pločice razvrstajte po brojevima na ravnu podlogu, red po red, pre lepljenja.",
  },
  {
    t: "Proverite motiv",
    d: "Okrenite pločice licem nagore i proverite da se motiv nastavlja bez prekida.",
  },
  {
    t: "Lepite redom",
    d: "Lepite pločicu po pločicu, počevši od donjeg levog ugla, prema oznakama.",
  },
];

export function MosaicGuide() {
  const [back, setBack] = useState(false);
  // Poleđina je ogledalo prednje strane: redosled u redu je obrnut.
  const cells = Array.from({ length: 9 }, (_, i) => {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const srcCol = back ? 2 - col : col;
    const n = row * 3 + srcCol + 1;
    return { n, color: COLORS[row * 3 + srcCol]! };
  });

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div>
        <div
          className="mx-auto grid w-full max-w-sm grid-cols-3 gap-1.5 rounded-2xl bg-ink/10 p-1.5"
          role="img"
          aria-label={
            back
              ? "Poleđina panela sa numerisanim pločicama"
              : "Prednja strana panela od 3x3 pločice"
          }
        >
          {cells.map((c, i) => (
            <div
              key={i}
              className="relative grid aspect-square place-items-center rounded-md transition-colors duration-500"
              style={{ background: back ? "#d9c9a3" : c.color }}
            >
              {back ? (
                <span className="font-serif text-4xl font-semibold text-ink">
                  {c.n}
                </span>
              ) : (
                <span
                  className="h-1/2 w-1/2 rotate-45 rounded-sm border-2 border-white/60"
                  aria-hidden
                />
              )}
            </div>
          ))}
        </div>
        <div className="mx-auto mt-5 flex w-fit rounded-full border border-line bg-white p-1 text-sm font-semibold">
          {[
            ["Prednja strana", false],
            ["Poleđina", true],
          ].map(([label, v]) => (
            <button
              key={String(label)}
              type="button"
              onClick={() => setBack(v as boolean)}
              aria-pressed={back === v}
              className={`rounded-full px-5 py-2 transition-colors ${back === v ? "bg-cobalt text-white" : "text-ink-soft"}`}
            >
              {label as string}
            </button>
          ))}
        </div>
        <p className="mx-auto mt-3 max-w-sm text-center text-sm text-ink-soft">
          Poleđina je ogledalo prednje strane, zato su brojevi u redu obrnutim
          redosledom.
        </p>
      </div>

      <ol className="grid gap-5">
        {STEPS.map((s, i) => (
          <li key={s.t} className="flex gap-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-terra font-serif text-lg font-semibold text-white">
              {i + 1}
            </span>
            <div>
              <h3 className="font-serif text-xl font-semibold">{s.t}</h3>
              <p className="mt-1 text-ink-soft">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
