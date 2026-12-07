"use client";

import { useEffect } from "react";

const AW = "AW-18611186061";

type Gtag = (...args: unknown[]) => void;

function labelFor(href: string): string | null {
  const h = href.toLowerCase();
  if (h.startsWith("tel:")) return "XojvCOKjuccdEI3TwKpF"; // poziv
  if (h.startsWith("viber:")) return "dHT9COWjuccdEI3TwKpF"; // Viber
  if (h.includes("wa.me") || h.includes("whatsapp"))
    return "IhSWCOijuccdEI3TwKpF"; // WhatsApp
  if (h.startsWith("mailto:")) return "9v5ECOujuccdEI3TwKpF"; // email
  return null;
}

export function ConversionTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href");
      if (!href) return;
      const label = labelFor(href);
      if (!label) return;
      (window as unknown as { gtag?: Gtag }).gtag?.("event", "conversion", {
        send_to: `${AW}/${label}`,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
