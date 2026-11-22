import Image from "next/image";
import Link from "next/link";
import {
  CONTACT,
  FAQ,
  WORKSHOP_VIDEOS,
  WORK_VIDEOS,
  type VideoItem,
} from "@/lib/site";
import { VideoTile } from "./VideoTile";
import { Reveal } from "@/components/ui/Reveal";

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt = "",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  /** Ako je zadata, hero je plav i prikazuje sliku sa desne strane. */
  image?: string;
  imageAlt?: string;
  /** Plav hero i bez slike. */
  dark?: boolean;
}) {
  if (image || dark) {
    return (
      <section className="tile-pattern relative overflow-hidden pt-32 pb-16 text-white md:pt-40 md:pb-24">
        <div
          className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rotate-45 rounded-[4rem] bg-white/[0.05]"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-12">
          <div className={image ? "lg:col-span-6" : "lg:col-span-9"}>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold">
              <span className="h-2 w-2 rounded-full bg-ochre" aria-hidden />
              {eyebrow}
            </p>
            <h1 className="mt-6 text-4xl leading-tight font-semibold md:text-6xl">
              {title}
            </h1>
            {text && (
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
                {text}
              </p>
            )}
          </div>
          {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl lg:col-span-6">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>
    );
  }
  return (
    <section className="relative overflow-hidden bg-cream pt-36 pb-16 md:pt-44 md:pb-24">
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rotate-45 rounded-[3rem] bg-cobalt/10"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-tight font-semibold md:text-6xl">
          {title}
        </h1>
        {text && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {text}
          </p>
        )}
      </div>
    </section>
  );
}

export function FaqList({ items = FAQ }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5 md:px-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-semibold marker:hidden">
            {f.q}
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream text-cobalt transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="mt-3 grid max-w-3xl gap-3 leading-relaxed text-ink-soft">
            {f.a.split("\n\n").map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  title = "Imate ideju? Realizujmo je zajedno.",
  text = "Besplatne konsultacije i ponuda u roku od 24 sata.",
  href = "/kontakt",
  button = "Pošaljite upit",
}: {
  title?: string;
  text?: string;
  href?: string;
  button?: string;
}) {
  return (
    <section className="tile-pattern relative overflow-hidden py-20 text-white">
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-8">
        <Reveal>
          <h2 className="max-w-2xl text-3xl leading-tight font-semibold md:text-5xl">
            {title}
          </h2>
          <p className="mt-3 text-lg text-white/75">{text}</p>
        </Reveal>
        <div className="flex flex-wrap gap-3">
          <Link href={href} className="btn btn-primary">
            {button}
          </Link>
          <a href={CONTACT.phones[0]!.href} className="btn btn-ghost text-white">
            {CONTACT.phones[0]!.label}
          </a>
        </div>
      </div>
    </section>
  );
}

/** Videi poređani u redove iste visine, bez obzira na proporcije. */
export function VideoRow({
  videos,
  rowHeight = "[--row-h:190px] sm:[--row-h:240px] md:[--row-h:300px]",
}: {
  videos: VideoItem[];
  /** Tailwind klase koje postavljaju --row-h (ciljna visina reda). */
  rowHeight?: string;
}) {
  return (
    <div
      className={`flex flex-wrap gap-3 md:gap-4 ${rowHeight} after:grow-[1000] after:basis-0 after:content-['']`}
    >
      {videos.map((v) => (
        <VideoTile key={v.src} v={v} />
      ))}
    </div>
  );
}

/** Video galerija: gotovi radovi i klipovi iz radionice. */
export function VideoGrid() {
  return (
    <div className="grid gap-14">
      <div>
        <h3 className="mb-6 font-serif text-2xl text-white">Gotovi radovi</h3>
        <VideoRow videos={WORK_VIDEOS} />
      </div>
      <div>
        <h3 className="mb-6 font-serif text-2xl text-white">Iz radionice</h3>
        <VideoRow videos={WORKSHOP_VIDEOS} />
      </div>
    </div>
  );
}

/** Traka sa kratkim klipovima iz radionice, uz opcionu sliku na kraju. */
export function WorkshopStrip({
  videos = WORKSHOP_VIDEOS,
  image,
}: {
  videos?: VideoItem[];
  image?: string;
}) {
  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-3 [--row-h:190px] after:grow-[1000] after:basis-0 after:content-[''] sm:[--row-h:240px] md:gap-4 md:[--row-h:300px]">
        {videos.map((v) => (
          <VideoTile key={v.src} v={v} />
        ))}
        {image && (
          <div
            className="relative overflow-hidden rounded-2xl"
            style={{
              flexGrow: 75,
              flexBasis: "calc(var(--row-h) * 0.75)",
              minWidth: "calc(var(--row-h) * 0.45)",
            }}
          >
            <div style={{ paddingBottom: "133.33%" }} />
            <Image
              src={image}
              alt="Pločice u pripremi za pečenje u našoj radionici"
              fill
              sizes="(min-width:768px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </div>
  );
}
