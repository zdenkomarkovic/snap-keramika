import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/constants";
import { SERVICES, getService, videosForFolder } from "@/lib/site";
import { PageHero, CtaBand, FaqList, VideoRow } from "@/components/sections/Shared";
import { MosaicGuide } from "@/components/sections/MosaicGuide";
import { Reveal } from "@/components/ui/Reveal";
import { ClickableImages } from "@/components/gallery/ClickableImages";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const s = getService((await params).slug);
  if (!s) return {};
  return buildMetadata({
    title: s.seoTitle ?? s.title,
    description: s.seoDescription ?? s.short,
    url: `${SITE_URL}/usluge/${s.slug}`,
    image: `${SITE_URL}${s.cover}`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const videos = videosForFolder(s.folder);
  const others = SERVICES.filter((o) => o.slug !== s.slug).slice(0, 3);

  return (
    <main>
      <PageHero
        eyebrow="Usluge"
        title={s.h1 ?? s.title}
        text={s.short}
        image={s.heroImage}
        imageAlt={s.title}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <p className="text-lg leading-relaxed text-ink-soft">{s.long}</p>
            <ul className="mt-8 grid gap-3">
              {s.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span
                    className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cobalt text-xs text-white"
                    aria-hidden
                  >
                    ✓
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <Link
              href={`/kontakt?usluga=${encodeURIComponent(s.formValue)}`}
              className="btn btn-primary mt-10"
            >
              Zatražite ponudu
            </Link>
          </Reveal>

          <ClickableImages images={s.images} title={s.title} />
        </div>
      </section>

      {videos.length > 0 && (
        <section className="bg-ink py-16 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="mb-8 text-3xl font-semibold">Video</h2>
            <VideoRow videos={videos} />
          </div>
        </section>
      )}

      {s.article && (
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <div className="grid gap-10">
              {s.article.map((a) => (
                <Reveal key={a.h}>
                  <h2 className="text-2xl font-semibold md:text-3xl">{a.h}</h2>
                  <div className="mt-4 grid gap-4 text-lg leading-relaxed text-ink-soft">
                    {a.p.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {s.slug === "keramicki-mozaik-paneli" && (
        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-semibold md:text-4xl">
              Kako se mozaik slaže
            </h2>
            <p className="mt-3 mb-12 max-w-2xl text-lg text-ink-soft">
              Svaka pločica je označena na poleđini, pa se panel sastavlja bez
              greške. Pogledajte kako.
            </p>
            <MosaicGuide />
          </div>
        </section>
      )}

      {s.cta && (
        <CtaBand
          title={s.cta.title}
          text={s.cta.text}
          button={s.cta.button}
          href={`/kontakt?usluga=${encodeURIComponent(s.formValue)}`}
        />
      )}

      {s.why && (
        <section className="bg-cream py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal>
              <h2 className="max-w-3xl text-3xl font-semibold md:text-4xl">
                {s.why.title}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {s.why.items.map((w, i) => (
                <Reveal key={w.t} delay={(i % 3) * 90}>
                  <div className="h-full rounded-3xl border border-line bg-white p-7">
                    <span
                      className="grid h-9 w-9 place-items-center rounded-full bg-cobalt text-sm text-white"
                      aria-hidden
                    >
                      ✓
                    </span>
                    <h3 className="mt-4 text-xl font-semibold">{w.t}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{w.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {s.faq && (
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <h2 className="mb-6 text-2xl font-semibold md:text-3xl">
              Česta pitanja o {s.title.toLowerCase()}
            </h2>
            <FaqList items={s.faq} />
          </div>
        </section>
      )}

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="text-3xl font-semibold">Pogledajte i ostale usluge</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/usluge/${o.slug}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-ink"
              >
                <Image
                  src={o.cover}
                  alt={o.title}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
                <span className="absolute bottom-5 left-6 font-serif text-2xl text-white">
                  {o.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
