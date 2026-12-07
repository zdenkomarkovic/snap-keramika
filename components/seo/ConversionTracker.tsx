"use client";

import { useEffect } from "react";

const SEND_TO = "AW-18611186061/NPZhCPiXuscdEI3TwKpF";
const CONTACT_LINK = /^(tel:|mailto:|viber:|https?:\/\/(wa\.me|api\.whatsapp\.com|wa\.link)\/)/i;

type Gtag = (...args: unknown[]) => void;

export function ConversionTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href");
      if (!href || !CONTACT_LINK.test(href)) return;
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      gtag?.("event", "conversion", {
        send_to: SEND_TO,
        value: 1.0,
        currency: "RSD",
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
