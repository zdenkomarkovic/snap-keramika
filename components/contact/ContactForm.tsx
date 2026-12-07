"use client";

import { useState, type FormEvent } from "react";
import { SERVICES } from "@/lib/site";

type Status = "idle" | "sending" | "ok" | "error";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-ink-soft/50 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20";

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Slanje nije uspelo.");
      form.reset();
      setStatus("ok");
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.(
        "event",
        "conversion",
        { send_to: "AW-18611186061/EJxrCMeDvscdEI3TwKpF" },
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Slanje nije uspelo.");
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div
        role="status"
        className="rounded-3xl border border-line bg-cream p-10 text-center"
      >
        <p className="font-serif text-3xl font-semibold text-cobalt">Hvala vam!</p>
        <p className="mt-3 text-ink-soft">
          Vaša poruka je poslata. Javićemo vam se u roku od 24 sata.
        </p>
        <button
          className="btn btn-primary mt-6"
          onClick={() => setStatus("idle")}
        >
          Pošalji novu poruku
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate={false}>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">
          Ime i prezime *
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Email *
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={field}
          />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Telefon
          <input name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Usluga
          <select
            name="service"
            defaultValue={defaultService ?? ""}
            className={field}
          >
            <option value="">Izaberite uslugu</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.formValue}>
                {s.title}
              </option>
            ))}
            <option value="Ostalo">Ostalo</option>
          </select>
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-semibold">
        Poruka *
        <textarea
          name="message"
          required
          minLength={10}
          rows={5}
          placeholder="Opišite vašu ideju, dimenzije prostora, rok…"
          className={field}
        />
      </label>
      {/* Honeypot protiv botova */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />
      {status === "error" && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary justify-self-start disabled:opacity-60"
      >
        {status === "sending" ? "Šaljem…" : "Pošaljite poruku"}
      </button>
    </form>
  );
}
