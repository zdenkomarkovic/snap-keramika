import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/constants";
import { CONTACT } from "@/lib/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/sections/Shared";

export const metadata = buildMetadata({
  title: "Kontakt, Agaruška 7 Beograd",
  description:
    "Kontakt SNAP studija dekorativne keramike: Agaruška 7, Rakovica, Beograd. Pozovite ili pošaljite upit za pločice, mozaike i stolove. Odgovor u 24 sata.",
  url: `${SITE_URL}/kontakt`,
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ usluga?: string }>;
}) {
  const { usluga } = await searchParams;
  return (
    <main>
      <PageHero
        dark
        eyebrow="Kontakt"
        title="Kontakt: fotokeramika i dekorativne pločice, Beograd"
        text="Odgovaramo na sva pitanja i pomažemo u realizaciji vašeg keramičkog projekta. Odgovor stiže u roku od 24 sata."
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-5">
          <div className="grid content-start gap-8 lg:col-span-2">
            <div>
              <h2 className="eyebrow">Telefon</h2>
              <ul className="mt-2 grid gap-1 font-serif text-2xl">
                {CONTACT.phones.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className="hover:text-cobalt">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost text-cobalt"
                >
                  WhatsApp
                </a>
                <a href={CONTACT.viber} className="btn btn-ghost text-cobalt">
                  Viber
                </a>
              </div>
            </div>
            <div>
              <h2 className="eyebrow">Email</h2>
              <a
                href={`mailto:${CONTACT.email}`}
                className="mt-2 block font-serif text-2xl hover:text-cobalt"
              >
                {CONTACT.email}
              </a>
            </div>
            <div>
              <h2 className="eyebrow">Adresa</h2>
              <p className="mt-2 font-serif text-2xl">{CONTACT.address}</p>
              <p className="mt-1 text-sm text-ink-soft">
                Posete su moguće isključivo uz prethodni dogovor.
              </p>
            </div>
            <div>
              <h2 className="eyebrow">Radno vreme</h2>
              <ul className="mt-2 grid max-w-xs gap-1 text-ink-soft">
                {CONTACT.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span>{h.days}</span>
                    <span className="font-medium text-ink">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-cream p-6 md:p-10 lg:col-span-3">
            <ContactForm defaultService={usluga} />
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold">Pronađite nas</h2>
            <a
              href={CONTACT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost text-cobalt"
            >
              Otvori u Google Maps →
            </a>
          </div>
          <iframe
            title="Mapa: SNAP studio, Agaruška 7, Rakovica"
            src={`https://www.google.com/maps?q=${CONTACT.mapCoords}&z=17&output=embed`}
            loading="lazy"
            className="h-96 w-full rounded-3xl border border-line"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}
