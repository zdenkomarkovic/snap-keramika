"use client";

import { useEffect, useRef, useState } from "react";
import { PROCESS } from "@/lib/site";
import { cn } from "@/lib/utils";

const STEP_MS = 6000;
const C = {
  cobalt: "#1d4f9c",
  deep: "#0f2c5c",
  ink: "#13213b",
  ochre: "#e3a72c",
  terra: "#c4602f",
  cream: "#fbf7ee",
  green: "#4f8a55",
};

/** Zajednički azulejo motiv koji "putuje" kroz sve korake. */
function Defs() {
  return (
    <defs>
      <symbol id="pa-motif" viewBox="0 0 100 100">
        <rect width="100" height="100" fill={C.cream} />
        <rect x="3" y="3" width="94" height="94" fill="none" stroke={C.cobalt} strokeWidth="3" />
        <path d="M50 9 91 50 50 91 9 50Z" fill={C.cobalt} />
        <path d="M50 21 79 50 50 79 21 50Z" fill={C.cream} />
        <circle cx="50" cy="50" r="16" fill={C.ochre} />
        <circle cx="50" cy="50" r="7" fill={C.terra} />
        {[
          [15, 15],
          [85, 15],
          [15, 85],
          [85, 85],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill={C.ochre} />
        ))}
      </symbol>
      <linearGradient id="pa-heat" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffd37a" />
        <stop offset="0.5" stopColor="#ff8a3d" />
        <stop offset="1" stopColor="#c2411c" />
      </linearGradient>
      <linearGradient id="pa-tint" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={C.cobalt} stopOpacity="0.45" />
        <stop offset="0.5" stopColor={C.ochre} stopOpacity="0.5" />
        <stop offset="1" stopColor={C.terra} stopOpacity="0.45" />
      </linearGradient>
      <clipPath id="pa-clip-printer">
        <rect x="0" y="0" width="800" height="262" />
      </clipPath>
      <clipPath id="pa-clip-tile">
        <rect width="200" height="200" rx="6" />
      </clipPath>
    </defs>
  );
}

function SceneDesign() {
  const swatches = [C.cobalt, C.ochre, C.terra, C.green];
  return (
    <g className="pa-fadein">
      <rect x="210" y="40" width="380" height="250" rx="18" fill={C.ink} />
      <rect x="226" y="56" width="348" height="218" rx="8" fill="#f3ead8" />
      <rect x="365" y="290" width="70" height="34" fill={C.ink} />
      <rect x="320" y="322" width="160" height="12" rx="6" fill={C.ink} />
      <use href="#pa-motif" x="300" y="80" width="170" height="170" className="pa-pop" />
      <rect
        x="294" y="74" width="182" height="182" rx="3" fill="none"
        stroke={C.terra} strokeWidth="2.5" strokeDasharray="10 8" className="pa-dash"
      />
      {swatches.map((c, i) => (
        <circle
          key={c} cx="660" cy={100 + i * 62} r="22" fill={c}
          stroke="#fff" strokeWidth="4" className="pa-pop"
          style={{ animationDelay: `${0.5 + i * 0.45}s`, filter: "drop-shadow(0 4px 6px rgba(0,0,0,.2))" }}
        />
      ))}
      <text x="660" y="64" textAnchor="middle" fontSize="15" fontWeight="600" fill="#46506a">
        Kolor profil
      </text>
      <text x="120" y="170" textAnchor="middle" fontSize="15" fontWeight="600" fill="#46506a">
        Vaša ideja
      </text>
      <use href="#pa-motif" x="70" y="185" width="100" height="100" opacity="0.9" transform="rotate(-6 120 235)" className="pa-pop" />
      <path d="M180 235 L222 235" stroke={C.terra} strokeWidth="3" strokeDasharray="6 6" className="pa-dash" />
    </g>
  );
}

function ScenePrint() {
  return (
    <g className="pa-fadein">
      <g clipPath="url(#pa-clip-printer)">
        <g className="pa-rise">
          <rect x="290" y="262" width="220" height="210" rx="4" fill="#fff" stroke="#d9cdb4" strokeWidth="2" />
          <use href="#pa-motif" x="315" y="285" width="170" height="170" />
          <rect x="290" y="262" width="220" height="14" fill="#efe6d2" />
        </g>
      </g>
      <rect x="170" y="262" width="460" height="112" rx="20" fill={C.deep} />
      <rect x="260" y="258" width="280" height="12" rx="6" fill="#06142c" />
      <rect x="170" y="262" width="460" height="14" fill="#173a78" opacity="0.7" />
      {[C.cobalt, C.ochre, C.terra, C.green].map((c, i) => (
        <rect
          key={c} x={210 + i * 34} y="330" width="22" height="22" rx="5" fill={c}
          className="pa-glow" style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
      <circle cx="590" cy="340" r="7" fill="#7be08a" className="pa-glow" />
      <text x="400" y="30" textAnchor="middle" fontSize="17" fontWeight="600" fill={C.ink}>
        Keramički pigmenti u prahu
      </text>
      <text x="400" y="54" textAnchor="middle" fontSize="15" fill="#46506a">
        štampaju se na transfer nalepnicu
      </text>
      <path d="M400 62 L400 72" stroke={C.terra} strokeWidth="3" strokeDasharray="4 4" className="pa-dash" />
    </g>
  );
}

function SceneFire({ temp }: { temp: number }) {
  const hot = temp > 450;
  return (
    <g className="pa-fadein">
      {/* peć */}
      <rect x="50" y="46" width="340" height="310" rx="22" fill="#4a2f26" />
      <rect x="82" y="70" width="156" height="48" rx="8" fill="#0b0f18" />
      <text x="160" y="104" textAnchor="middle" fontSize="28" fontWeight="700" fill={C.ochre} style={{ fontVariantNumeric: "tabular-nums" }}>
        {Math.round(temp)}°C
      </text>
      <rect x="82" y="138" width="276" height="196" rx="12" fill="url(#pa-heat)" className="pa-glow" opacity={0.4 + (temp / 900) * 0.6} />
      <rect x="82" y="138" width="276" height="196" rx="12" fill="none" stroke="#2a1812" strokeWidth="6" />
      {[160, 190, 220].map((y) => (
        <path key={y} d={`M94 ${y} q 20 -12 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`} stroke="#fff6d8" strokeWidth="2.5" fill="none" opacity="0.55" />
      ))}
      <rect x="118" y="288" width="204" height="10" rx="3" fill="#3d2a22" />
      <g className="pa-el" style={{ filter: hot ? "drop-shadow(0 0 12px #ffb347)" : undefined }}>
        <use href="#pa-motif" x="160" y="214" width="120" height="74" preserveAspectRatio="xMidYMid slice" />
      </g>
      {[130, 220, 310].map((x, i) => (
        <path key={x} d={`M${x} 135 q -10 -14 0 -28 t 0 -28`} stroke="#ff9a52" strokeWidth="4" strokeLinecap="round" fill="none" className="pa-wave" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}

      {/* presek pločice */}
      <g transform="translate(440 64)">
        <text x="150" y="0" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.ink}>
          Presek pločice
        </text>
        <rect x="10" y="196" width="280" height="70" rx="4" fill="#d9b48f" />
        <text x="150" y="238" textAnchor="middle" fontSize="14" fontWeight="600" fill="#6b4a2c">keramika</text>
        <rect x="10" y="140" width="280" height="56" fill="#fffdf8" stroke="#d8cdb5" strokeWidth="2" />
        <rect x="10" y="140" width="280" height="56" fill="url(#pa-tint)" className="pa-late" />
        <text x="150" y="190" textAnchor="middle" fontSize="13" fontWeight="600" fill="#8a7d5e" className="pa-glow">glazura</text>
        <g className="pa-sink">
          {[C.cobalt, C.ochre, C.terra, C.cobalt, C.green, C.ochre, C.terra].map((c, i) => (
            <rect key={i} x={14 + i * 39} y="112" width="34" height="18" rx="4" fill={c} />
          ))}
        </g>
        <text x="150" y="98" textAnchor="middle" fontSize="13" fontWeight="600" fill={C.terra}>pigment</text>
        <path d="M150 104 l0 10" stroke={C.terra} strokeWidth="2.5" strokeDasharray="3 3" className="pa-dash" />
        <text x="150" y="300" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.cobalt} className="pa-late">
          pigment + glazura = jedna celina
        </text>
      </g>
    </g>
  );
}

function SceneCheck() {
  return (
    <g className="pa-fadein">
      <g transform="translate(300 40)">
        <rect x="8" y="12" width="200" height="200" rx="8" fill="#13213b" opacity="0.15" />
        <use href="#pa-motif" width="200" height="200" />
        <g clipPath="url(#pa-clip-tile)">
          <rect x="-90" y="-20" width="46" height="260" fill="#fff" opacity="0.55" className="pa-sweep" />
        </g>
        <rect width="200" height="200" rx="6" fill="none" stroke="#fff" strokeWidth="3" opacity="0.6" />
        <g className="pa-lens">
          <circle cx="0" cy="0" r="46" fill="#fff" fillOpacity="0.18" stroke={C.ink} strokeWidth="6" />
          <path d="M33 33 L70 70" stroke={C.ink} strokeWidth="9" strokeLinecap="round" />
        </g>
      </g>
      <g className="pa-pop" style={{ animationDelay: "2.4s" }}>
        <circle cx="560" cy="70" r="30" fill={C.green} />
        <path d="M546 70 l10 10 l20 -22" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      {["UV otporno", "Otporno na vlagu", "Hemijski otporno"].map((t, i) => (
        <g key={t} className="pa-pop" style={{ animationDelay: `${1.2 + i * 0.4}s` }}>
          <rect x={95 + i * 210} y="290" width="190" height="44" rx="22" fill="#fff" stroke={C.cobalt} strokeWidth="2" />
          <text x={190 + i * 210} y="318" textAnchor="middle" fontSize="15" fontWeight="600" fill={C.cobalt}>
            {t}
          </text>
        </g>
      ))}
    </g>
  );
}

export function ProcessAnimation() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [temp, setTemp] = useState(20);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(!!e?.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Brojač temperature u koraku "Pečenje"
  useEffect(() => {
    if (step !== 2) return;
    setTemp(20);
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 3600);
      setTemp(20 + (900 - 20) * (1 - Math.pow(1 - p, 2)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [step]);

  const running = inView && !paused;
  const current = PROCESS[step]!;

  return (
    <div
      ref={root}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="overflow-hidden rounded-[2rem] bg-paper text-ink shadow-2xl"
    >
      <div className="bg-cream p-3 sm:p-6">
        <svg
          viewBox="0 0 800 400"
          role="img"
          aria-label="Animirana shema: dizajn motiva, štampa na transfer nalepnicu, pečenje na 900 stepeni i kontrola kvaliteta"
          className="mx-auto block h-auto w-full max-w-4xl"
        >
          <Defs />
          <g key={step}>
            {step === 0 && <SceneDesign />}
            {step === 1 && <ScenePrint />}
            {step === 2 && <SceneFire temp={temp} />}
            {step === 3 && <SceneCheck />}
          </g>
        </svg>
      </div>

      <div className="px-5 pt-5 pb-2 md:px-8" aria-live="polite">
        <h3 className="font-serif text-2xl font-semibold md:text-3xl">
          <span className="mr-3 text-terra">{current.n}</span>
          {current.title}
        </h3>
        <p className="mt-2 max-w-2xl text-ink-soft">{current.text}</p>
      </div>

      <div role="tablist" aria-label="Koraci procesa" className="grid grid-cols-2 gap-px bg-line p-px md:grid-cols-4">
        {PROCESS.map((p, i) => (
          <button
            key={p.n}
            role="tab"
            aria-selected={i === step}
            onClick={() => setStep(i)}
            className={cn(
              "relative bg-paper px-4 py-4 text-left transition-colors hover:bg-cream",
              i === step && "bg-cream",
            )}
          >
            <span className="block text-xs font-bold tracking-widest text-terra">{p.n}</span>
            <span className={cn("block font-semibold", i === step ? "text-cobalt" : "text-ink")}>
              {p.title}
            </span>
            <span className="absolute inset-x-0 bottom-0 h-1 bg-transparent">
              {i === step && (
                <span
                  key={`${step}-${running}`}
                  className="pa-bar absolute inset-0 bg-terra"
                  style={{
                    animationDuration: `${STEP_MS}ms`,
                    animationPlayState: running ? "running" : "paused",
                  }}
                  onAnimationEnd={() => setStep((s) => (s + 1) % PROCESS.length)}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
