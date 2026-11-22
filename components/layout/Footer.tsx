import Link from "next/link";
import { CONTACT, SERVICES } from "@/lib/site";

export function Footer() {
  return (
    <footer className="tile-pattern relative text-white/80">
      <div className="tile-border h-2" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <p className="font-serif text-3xl font-bold text-white">SNAP</p>
          <p className="eyebrow !text-ochre mt-1">Dekorativna keramika</p>
          <p className="mt-5 max-w-md leading-relaxed">
            Grafički studio SNAP od 1999. godine prenosi fotografije i motive na
            keramiku. Boje pečene na 900°C traju zauvek.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/25 px-4 py-2 text-sm font-medium hover:bg-white hover:text-cobalt-deep"
            >
              Instagram
            </a>
            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/25 px-4 py-2 text-sm font-medium hover:bg-white hover:text-cobalt-deep"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-sans text-sm font-semibold tracking-widest text-white uppercase">
            Usluge
          </h2>
          <ul className="mt-5 grid gap-2.5">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/usluge/${s.slug}`} className="hover:text-ochre">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-sans text-sm font-semibold tracking-widest text-white uppercase">
            Kontakt
          </h2>
          <address className="mt-5 grid gap-2.5 not-italic">
            <span>{CONTACT.address}</span>
            {CONTACT.phones.map((p) => (
              <a key={p.href} href={p.href} className="hover:text-ochre">
                {p.label}
              </a>
            ))}
            <span className="flex gap-4">
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-ochre">
                WhatsApp
              </a>
              <a href={CONTACT.viber} className="hover:text-ochre">
                Viber
              </a>
            </span>
            <a href={`mailto:${CONTACT.email}`} className="hover:text-ochre">
              {CONTACT.email}
            </a>
          </address>
          <ul className="mt-5 grid gap-1 text-sm text-white/60">
            {CONTACT.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-white/55 md:flex-row md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Studio Dekorativne Keramike SNAP.</p>
          <p>
            Izrada sajta{" "}
            <a
              href="https://manikamwebsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-ochre"
            >
              Manikam Web Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
