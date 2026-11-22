import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().default(""),
  service: z.string().trim().max(100).optional().default(""),
  message: z.string().trim().min(10).max(5000),
  website: z.string().optional(), // honeypot
});

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Proverite unete podatke i pokušajte ponovo." },
      { status: 400 },
    );
  }
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true }); // bot: tiho ignorišemo

  const { MAILJET_API_KEY, MAILJET_SECRET_KEY, SITE_MAIL_SENDER, SITE_MAIL_RECEIVER } =
    process.env;
  if (!MAILJET_API_KEY || !MAILJET_SECRET_KEY || !SITE_MAIL_SENDER || !SITE_MAIL_RECEIVER) {
    console.error("Mailjet env varijable nisu podešene.");
    return NextResponse.json(
      { error: "Slanje trenutno nije dostupno. Pozovite nas telefonom." },
      { status: 500 },
    );
  }

  const res = await fetch("https://api.mailjet.com/v3.1/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization:
        "Basic " +
        Buffer.from(`${MAILJET_API_KEY}:${MAILJET_SECRET_KEY}`).toString("base64"),
    },
    body: JSON.stringify({
      Messages: [
        {
          From: { Email: SITE_MAIL_SENDER, Name: "Sajt SNAP keramika" },
          To: [{ Email: SITE_MAIL_RECEIVER }],
          ReplyTo: { Email: d.email, Name: d.name },
          Subject: `Nova poruka sa sajta: ${d.service || "Upit"} (${d.name})`,
          TextPart: `Ime: ${d.name}\nEmail: ${d.email}\nTelefon: ${d.phone}\nUsluga: ${d.service}\n\n${d.message}`,
          HTMLPart: `<p><b>Ime:</b> ${esc(d.name)}<br><b>Email:</b> ${esc(d.email)}<br><b>Telefon:</b> ${esc(d.phone)}<br><b>Usluga:</b> ${esc(d.service)}</p><p>${esc(d.message).replace(/\n/g, "<br>")}</p>`,
        },
      ],
    }),
  });

  if (!res.ok) {
    console.error("Mailjet greška", res.status, await res.text());
    return NextResponse.json(
      { error: "Slanje nije uspelo. Pokušajte ponovo ili nas pozovite." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
