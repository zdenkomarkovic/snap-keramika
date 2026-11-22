import Image from "next/image";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/constants";
import { ABOUT_IMAGES, WORKSHOP_VIDEOS, media } from "@/lib/site";
import { CtaBand, PageHero, WorkshopStrip } from "@/components/sections/Shared";
import { VideoTile } from "@/components/sections/VideoTile";
import { ProcessAnimation } from "@/components/sections/ProcessAnimation";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const LAST_WORKSHOP_VIDEO = WORKSHOP_VIDEOS[WORKSHOP_VIDEOS.length - 1]!;

export const metadata = buildMetadata({
  title: "Fotokeramika Beograd od 1999. godine",
  description:
    "Grafički studio SNAP: fotokeramika i dekorativne pločice u Beogradu od 1999. Fotografije na porcelanu i keramici, trajna garancija, saradnja sa muzejima.",
  url: `${SITE_URL}/o-nama`,
});

const VALUES = [
  {
    t: "Kvalitet",
    d: "Kvalitetni materijali i mašine, uz doživotnu garanciju na proizvod.",
  },
  {
    t: "Inovacija",
    d: "Stalno se usavršavamo i ulažemo u novu tehnologiju.",
  },
  {
    t: "Pouzdanost",
    d: "Od 1999. godine poštujemo dogovorene rokove.",
  },
];

const REFS = [
  {
    t: "Narodni muzej Srbije",
    d: "Keramički paneli.",
  },
  {
    t: "Dečji kulturni centar Beograd",
    d: "Umetničke dekoracije za prostor namenjen deci i obrazovanju.",
  },
  {
    t: "Hoteli i restorani",
    d: "Dekoracije u ugostiteljskim objektima širom Beograda i Srbije.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="Od 1999. godine"
        title="Grafički studio SNAP: fotokeramika u Beogradu od 1999. godine"
        image={media("FOTOGRAFIJE ZA KUHINJE", "1.webp")}
        imageAlt="Kuhinja sa dekorativnim keramičkim panelom"
        text="Naša osnovna delatnost je fotokeramika, odnosno izrada fotografija na porcelanu i keramici."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
          <Reveal>
            <div className="grid gap-4 text-lg leading-relaxed text-ink-soft">
              <p>
                Na tržištu postojimo od 1999. godine i od samog osnivanja firme
                važimo za stabilnog i pouzdanog partnera.
              </p>
              <p>
                Konstantno se edukujemo i investiramo u nove tehnologije kako
                bi pružili:
              </p>
              <ul className="grid gap-2 text-ink">
                {["Najbolji kvalitet proizvoda", "Povoljne cene i", "Stalno poštovanje rokova"].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="text-terra" aria-hidden>
                      ◆
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <p>
                Fotokeramika je tehnologija prenošenja fotografije na porcelan
                ili keramiku i ima svoju primenu u arhitekturi, dizajnu
                enterijera, eksterijera i izradi različitih kućnih dekoracija. U
                proizvodnji koristimo najkvalitetnije materijale i mašine, a za
                svoje proizvode dajemo trajnu garanciju.
              </p>
              <p>
                U dosadašnjem radu sarađivali smo sa ustanovama kao što Dečji
                kulturni centar Beograd, Narodni muzej Srbije, kao i sa nekim
                poznatim hotelima i restoranima.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            <Reveal className="relative mt-10 aspect-[3/4] overflow-hidden rounded-[2rem]">
              <Image
                src={ABOUT_IMAGES[0]!}
                alt="Pločice u pripremi za pečenje u našoj radionici"
                fill
                sizes="(min-width:1024px) 25vw, 45vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal
              delay={100}
              className="relative aspect-[3/4] overflow-hidden rounded-[2rem]"
            >
              <VideoTile v={LAST_WORKSHOP_VIDEO} fill />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="tile-pattern py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Tehnologija"
              title="Fotokeramika: nauka iza umetnosti"
              text="Pigmenti u prahu izdrže preko 900°C i pretapaju se sa glazurom. Rezultat je dekoracija otporna na UV zračenje, hemikalije i vlagu."
            />
          </Reveal>
          <Reveal className="mt-12">
            <ProcessAnimation />
          </Reveal>
          <h3 className="mt-16 mb-2 font-serif text-2xl text-white">
            Iz naše radionice
          </h3>
          <WorkshopStrip
            videos={WORKSHOP_VIDEOS.slice(0, -1)}
            image={ABOUT_IMAGES[1]!}
          />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading eyebrow="Reference" title="Naši istaknuti projekti" />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {REFS.map((r, i) => (
              <Reveal as="article" key={r.t} delay={i * 90}>
                <div className="h-full rounded-3xl border border-line bg-white p-8">
                  <span className="text-2xl text-terra" aria-hidden>
                    ◆
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold">{r.t}</h3>
                  <p className="mt-2 text-ink-soft">{r.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading eyebrow="Vrednosti" title="Na čemu gradimo posao" />
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.t} delay={i * 90}>
                <h3 className="font-serif text-3xl font-semibold text-cobalt">
                  {v.t}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{v.d}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-16 max-w-2xl border-l-4 border-ochre pl-6 text-lg text-ink-soft">
            <strong className="text-ink">Vladan Mišković, inž.</strong>, osnivač
            i vlasnik. Decenijsko iskustvo u grafičkoj industriji i keramičkoj
            tehnologiji; studio je pokrenuo 1999. godine.
          </p>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
