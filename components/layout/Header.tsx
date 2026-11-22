"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT, DARK_HERO_PATHS, NAV, SERVICES } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  // Početna ima plavi hero: dok je zaglavlje providno, tekst je beo.
  const path = usePathname();
  const onDark =
    (path === "/" || path === "/o-nama" || DARK_HERO_PATHS.includes(path)) && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || open
            ? "bg-paper/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 md:px-8">
          <Link
            href="/"
            onClick={close}
            className="flex items-center gap-3"
            aria-label="SNAP Dekorativna Keramika, početna"
          >
            <Image
              src="/logo.webp"
              alt="SNAP Studio Dekorativne Keramike"
              width={900}
              height={370}
              priority
              sizes="140px"
              className={cn(
                "h-12 w-auto mix-blend-multiply transition-all md:h-14",
                onDark && "rounded-xl bg-paper px-2.5 py-1"
              )}
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Glavna navigacija">
            {NAV.map((item) =>
              "children" in item ? (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={cn(
                      "rounded-full px-4 py-2 text-[0.95rem] font-medium",
                      onDark ? "text-white hover:text-ochre" : "text-ink hover:text-cobalt"
                    )}
                  >
                    {item.label} <span aria-hidden>▾</span>
                  </Link>
                  <div className="invisible absolute left-0 top-full w-72 translate-y-2 pt-3 opacity-0 transition-all group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul className="overflow-hidden rounded-2xl border border-line bg-paper p-2 shadow-xl">
                      {SERVICES.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/usluge/${s.slug}`}
                            className="block rounded-xl px-4 py-2.5 text-sm font-medium text-ink hover:bg-cream hover:text-cobalt"
                          >
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-[0.95rem] font-medium",
                    onDark ? "text-white hover:text-ochre" : "text-ink hover:text-cobalt"
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT.phones[0]!.href}
              className="btn btn-primary hidden !py-2.5 md:inline-flex"
            >
              {CONTACT.phones[0]!.label}
            </a>
            <button
              type="button"
              className={cn(
                "grid h-11 w-11 place-items-center rounded-full border lg:hidden",
                onDark ? "border-white/30 bg-white/10" : "border-line bg-paper"
              )}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Zatvori meni" : "Otvori meni"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={cn(
                    "absolute left-0 h-0.5 w-5 transition-all",
                    onDark ? "bg-white" : "bg-ink",
                    open ? "top-1.5 rotate-45" : "top-0"
                  )}
                />
                <span
                  className={cn(
                    "absolute top-1.5 left-0 h-0.5 w-5 transition-opacity",
                    onDark ? "bg-white" : "bg-ink",
                    open && "opacity-0"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-0.5 w-5 transition-all",
                    onDark ? "bg-white" : "bg-ink",
                    open ? "top-1.5 -rotate-45" : "top-3"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 top-[4.5rem] z-40 bottom-0 overflow-y-auto bg-paper px-5 pb-10 transition-all duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <ul className="divide-y divide-line">
          {NAV.map((item) => (
            <li key={item.href} className="py-1">
              {"children" in item ? (
                <>
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={close}
                      className="block flex-1 py-3 font-serif text-2xl text-ink"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setServicesOpen((v) => !v)}
                      aria-expanded={servicesOpen}
                      aria-controls="mobile-services"
                      aria-label={servicesOpen ? "Sakrij usluge" : "Prikaži usluge"}
                      className="grid h-11 w-11 place-items-center rounded-full text-cobalt"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className={cn(
                          "h-6 w-6 fill-none stroke-current stroke-2 transition-transform",
                          servicesOpen && "rotate-180",
                        )}
                        aria-hidden
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </div>
                  <ul
                    id="mobile-services"
                    className={cn(
                      "grid gap-1 overflow-hidden pl-4 transition-all duration-300",
                      servicesOpen ? "mb-2 max-h-96 opacity-100" : "max-h-0 opacity-0",
                    )}
                  >
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/usluge/${s.slug}`}
                          onClick={close}
                          tabIndex={servicesOpen ? 0 : -1}
                          className="block py-2 text-ink-soft"
                        >
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link
                  href={item.href}
                  onClick={close}
                  className="block py-3 font-serif text-2xl text-ink"
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
