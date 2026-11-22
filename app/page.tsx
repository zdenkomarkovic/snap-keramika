import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import {
  ABOUT_IMAGES,
  CONTACT,
  FAQ,
  SERVICES,
  TESTIMONIALS,
  media,
  WORK_VIDEOS,
} from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Gallery } from "@/components/gallery/Gallery";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { ProcessAnimation } from "@/components/sections/ProcessAnimation";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand, FaqList, VideoRow } from "@/components/sections/Shared";

export const metadata = buildMetadata({
  title: "Fotokeramika i dekorativna keramika Beograd | SNAP studio",
  absoluteTitle: true,
  description:
    "Fotokeramika i dekorativne pločice po meri u Beogradu od 1999: kuhinje, kupatila, stolovi, kućni brojevi, mozaik paneli i table. Boje pečene na 900°C.",
});

const FORMATS = [
  { format: "10 x 10 cm", use: "Akcentne dekoracije, bordure" },
  { format: "15 x 15 cm", use: "Standardne kuhinjske pločice" },
  { format: "20 x 20 cm", use: "Backsplash paneli" },
  { format: "20 x 25 cm", use: "Veći dekorativni paneli" },
  { format: "Po meri", use: "Kompozicije od više pločica" },
];

const TRUST = [
  "Narodni muzej Srbije",
  "Dečji kulturni centar Beograd",
  "Hoteli i restorani",
];

const STATS = [
  { v: "25+", l: "godina iskustva" },
  { v: "500+", l: "realizovanih projekata" },
  { v: "900°C", l: "temperatura pečenja" },
  { v: "∞", l: "trajnost boja" },
];

function HeroStats({ className = "" }: { className?: string }) {
  return (
    <dl
      className={`grid max-w-lg grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4 ${className}`}
    >
      {STATS.map((s) => (
        <div key={s.l}>
          <dt className="font-serif text-3xl font-semibold text-ochre">
            {s.v}
          </dt>
          <dd className="mt-1 text-xs leading-snug text-white/70">{s.l}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section className="tile-pattern relative overflow-hidden pt-24 pb-12 text-white md:pt-32 md:pb-24">
        <div
          className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rotate-45 rounded-[4rem] bg-white/[0.05]"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 md:gap-12 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white md:px-4 md:py-1.5 md:text-sm">
              <span className="h-2 w-2 rounded-full bg-ochre" aria-hidden />
              Od 1999. godine
            </p>
            <h1 className="mt-4 text-3xl md:mt-6 leading-[1.1] font-semibold sm:text-4xl md:text-6xl md:leading-[1.05]">
              SNAP studio:{" "}
              <em className="text-ochre not-italic">dekorativna keramika</em> i
              fotokeramika u Beogradu
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 md:mt-6 md:text-lg">
              Pretvaramo Vaše ideje u trajne dekoracije na keramici. Svaki komad
              je jedinstven, ručno pripremljen i trajan.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 md:mt-9 md:gap-3">
              <Link href="/galerija" className="btn btn-primary btn-sm">
                Pogledajte neka idejna rešenja
              </Link>
              <Link
                href="/kontakt"
                className="btn btn-ghost btn-sm text-white"
              >
                Zatražite ponudu
              </Link>
            </div>
            <HeroStats className="mt-12 hidden lg:grid" />
          </div>

          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 md:gap-4">
              <div className="relative col-span-7 row-span-2 aspect-[3/4.2] overflow-hidden rounded-[2rem] shadow-2xl">
                <Image
                  src={SERVICES[0]!.cover}
                  alt="Kuhinjsko ostrvo sa dekorativnim keramičkim panelima"
                  fill
                  priority
                  sizes="(min-width:1024px) 30vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div className="relative col-span-5 aspect-square overflow-hidden rounded-[2rem] rounded-tr-[5rem] shadow-xl">
                <Image
                  src={SERVICES[3]!.cover}
                  alt="Keramički kućni broj 76 sa mediteranskim motivom"
                  fill
                  priority
                  sizes="(min-width:1024px) 20vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="relative col-span-5 aspect-[4/5] overflow-hidden rounded-[2rem] rounded-bl-[5rem] shadow-xl">
                <Image
                  src={SERVICES[1]!.cover}
                  alt="Foto mozaik u kupatilu"
                  fill
                  sizes="(min-width:1024px) 20vw, 40vw"
                  className="object-cover object-[45%_50%]"
                />
              </div>
            </div>
            <div className="absolute -bottom-5 left-4 hidden rotate-[-4deg] rounded-2xl bg-ochre px-5 py-3 font-serif text-lg font-semibold text-ink shadow-lg sm:block">
              Svaki komad je jedinstven
            </div>
          </div>

          <HeroStats className="lg:hidden" />
        </div>
      </section>

      {/* POVERENJE */}
      <section className="border-y border-line bg-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 px-5 py-8 text-center md:flex-row md:gap-10 md:px-8 md:py-6">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-terra uppercase md:text-sm md:tracking-widest md:text-ink-soft">
            <span className="h-px w-6 bg-terra/50 md:hidden" aria-hidden />
            Ukazali su nam poverenje
            <span className="h-px w-6 bg-terra/50 md:hidden" aria-hidden />
          </p>
          <ul className="grid w-full gap-2.5 sm:grid-cols-3 md:flex md:w-auto md:items-center md:gap-10">
            {TRUST.map((t, i) => (
              <li
                key={t}
                className="flex items-center justify-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 font-serif text-lg text-ink shadow-sm md:border-0 md:bg-transparent md:p-0 md:text-xl md:shadow-none"
              >
                {i > 0 && (
                  <span className="hidden text-terra md:inline" aria-hidden>
                    ◆
                  </span>
                )}
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* USLUGE */}
      <section id="usluge" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Naše usluge"
              title="Dekoracije na keramici"
              text="Specijalizovani smo za fotokeramiku - tehnologiju koja prenosi fotografije na keramičke pločice"
            />
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-6">
            {SERVICES.map((s, i) => {
              const big = i === 0 || i === 3;
              return (
                <Reveal
                  key={s.slug}
                  delay={(i % 3) * 90}
                  className={big ? "md:col-span-4" : "md:col-span-2"}
                >
                  <Link
                    href={`/usluge/${s.slug}`}
                    className={`group relative block overflow-hidden rounded-[2rem] bg-ink ${big ? "aspect-[16/10]" : "aspect-[4/5] md:aspect-auto md:h-full md:min-h-[22rem]"}`}
                  >
                    <Image
                      src={s.cover}
                      alt={s.title}
                      fill
                      sizes={big ? "(min-width:768px) 66vw, 100vw" : "(min-width:768px) 33vw, 100vw"}
                      className="object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
                      <h3 className="text-2xl font-semibold md:text-3xl">
                        {s.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">
                        {s.short}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ochre">
                        Saznajte više
                        <span
                          aria-hidden
                          className="transition-transform group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRE I POSLE */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              center
              eyebrow="Pre i posle"
              title="Isti prostor, potpuno drugačiji utisak"
              text="Kuhinjsko ostrvo sa običnim belim pločicama i isto ostrvo sa keramičkim panelom. Prevucite klizač da uporedite."
            />
          </Reveal>
          <Reveal className="mt-12">
            <BeforeAfter
              before={media("FOTOGRAFIJE ZA KUHINJE", "Gemini_Generated_Image_v1cf22v1cf22v1cf.webp")}
              after={media("FOTOGRAFIJE ZA KUHINJE", "2.webp")}
              beforeAlt="Kuhinjsko ostrvo sa običnim belim pločicama"
              afterAlt="Isto kuhinjsko ostrvo sa šarenim dekorativnim keramičkim panelom"
            />
          </Reveal>
          <div className="mt-10 text-center">
            <Link
              href={`/kontakt?usluga=${encodeURIComponent(SERVICES[0]!.formValue)}`}
              className="btn btn-primary"
            >
              Zatražite ponudu za kuhinju
            </Link>
          </div>
        </div>
      </section>

      {/* O NAMA */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          <Reveal className="relative grid grid-cols-2 gap-4">
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-[2rem]">
              <Image
                src={ABOUT_IMAGES[0]!}
                alt="Pločice pripremljene za pečenje"
                fill
                sizes="(min-width:1024px) 25vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem]">
              <Image
                src={ABOUT_IMAGES[1]!}
                alt="Keramičke pločice sa štampom spremne za peć"
                fill
                sizes="(min-width:1024px) 25vw, 45vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal>
            <SectionHeading
              eyebrow="O nama"
              title="Više od dve decenije zanatske tradicije"
              text="Osnovna delatnost Grafičkog studija SNAP je fotokeramika. Na tržištu smo od 1999. godine i gradimo ugled stabilnog, pouzdanog partnera koji ulaže u novu tehnologiju, drži rokove i daje doživotnu garanciju na proizvod."
            />
            <Link href="/o-nama" className="btn btn-primary mt-8">
              Više o nama
            </Link>
          </Reveal>
        </div>
      </section>

      {/* PROCES */}
      <section className="tile-pattern py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Proces"
              title="Kako nastaju naše dekoracije"
              text="Od ideje do pločice koja se ne ljušti, ne bledi i ne gubi sjaj."
            />
          </Reveal>
          <Reveal className="mt-14">
            <ProcessAnimation />
          </Reveal>
        </div>
      </section>

      {/* DIMENZIJE */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Dimenzije" title="Dostupni formati pločica" />
            <div className="mt-6 grid gap-4 text-lg leading-relaxed text-ink-soft">
              <p>
                Naše kuhinjske dekorativne pločice dostupne su u standardnim
                formatima keramičkih pločica. Kompozicija se sastavlja od više
                pločica prema dimenzijama vašeg kuhinjskog prostora.
              </p>
              <p>
                Montaža je jednostavna - koriste se standardni lepkovi za
                pločice. Pločice se mogu prati hemijskim sredstvima za čišćenje
                bez ikakvog oštećenja dekoracije.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="overflow-hidden rounded-3xl border border-line bg-white">
              <table className="w-full text-left">
                <thead className="bg-cobalt text-white">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Format</th>
                    <th className="px-6 py-4 font-semibold">Primena</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {FORMATS.map((f) => (
                    <tr key={f.format}>
                      <td className="px-6 py-4 font-serif text-xl font-semibold whitespace-nowrap text-cobalt">
                        {f.format}
                      </td>
                      <td className="px-6 py-4 text-ink-soft">{f.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GALERIJA */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Galerija"
                title="Neka idejna rešenja"
                text="Inspiracija za vaš prostor. Svaki motiv možemo prilagoditi vašem."
              />
            </Reveal>
            <Link href="/galerija" className="btn btn-ghost text-cobalt">
              Pogledajte sva idejna rešenja →
            </Link>
          </div>
          <div className="mt-10">
            <Gallery limit={8} />
          </div>
        </div>
      </section>

      {/* VIDEO */}
      <section className="bg-ink py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading
                light
                eyebrow="Iz naše radionice"
                title="Pogledajte keramiku na delu"
                text="Kratki snimci naših radova i postupka izrade."
              />
            </Reveal>
            <Link href="/galerija#video" className="btn btn-primary shrink-0">
              Svi video snimci
            </Link>
          </div>
          <Reveal className="mx-auto mt-10 grid max-w-4xl gap-3 md:gap-4">
            <VideoRow
              videos={WORK_VIDEOS.filter((v) => v.height > v.width).slice(0, 3)}
              rowHeight="[--row-h:300px] md:[--row-h:500px]"
            />
            <VideoRow
              videos={WORK_VIDEOS.filter((v) => v.width > v.height).slice(0, 1)}
              rowHeight="[--row-h:300px] md:[--row-h:500px]"
            />
          </Reveal>
        </div>
      </section>

      {/* UTISCI */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <SectionHeading
              center
              eyebrow="Utisci klijenata"
              title="Šta kažu naši klijenti"
            />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal as="article" key={t.name} delay={i * 100}>
                <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-8">
                  <span className="font-serif text-6xl leading-none text-ochre" aria-hidden>
                    “
                  </span>
                  <blockquote className="-mt-2 flex-1 leading-relaxed text-ink-soft">
                    {t.text}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-line pt-4">
                    <span className="block font-semibold">{t.name}</span>
                    <span className="text-sm text-ink-soft">
                      {t.project} · {t.place}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="pitanja" className="bg-cream py-20 md:py-28">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <SectionHeading
              eyebrow="Česta pitanja"
              title="Sve što vas zanima"
              text="Tehnologija, održavanje, postavljanje. Ostalo rado objašnjavamo telefonom."
            />
          </Reveal>
          <Reveal className="lg:col-span-3">
            <FaqList />
          </Reveal>
        </div>
      </section>

      <CtaBand
        text={`Besplatne konsultacije. Pozovite ${CONTACT.phones[0]!.label} ili nam pišite.`}
      />
    </main>
  );
}
