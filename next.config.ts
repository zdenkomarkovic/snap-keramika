import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Strict mode za React - hvata potencijalne probleme ranije
  reactStrictMode: true,

  // Optimizacija slika - dodaj domene po potrebi
  images: {
    remotePatterns: [
      // Primer:
      // {
      //   protocol: "https",
      //   hostname: "example.com",
      // },
    ],
  },

  // Stare adrese sa WordPress sajta -> nove (301), da se zadrži Google rang.
  async redirects() {
    const svc = (from: string, slug: string) => ({
      source: from,
      destination: `/usluge/${slug}`,
      permanent: true,
    });
    return [
      // Adresa bez "www" -> sa "www" (jedna verzija sajta za Google).
      {
        source: "/:path*",
        has: [{ type: "host", value: "dekorativnakeramika.rs" }],
        destination: "https://www.dekorativnakeramika.rs/:path*",
        permanent: true,
      },
      svc("/dekorativne-plocice-za-kuhinje", "dekorativne-plocice-za-kuhinje"),
      svc("/usluge/kuhinjske-plocice", "dekorativne-plocice-za-kuhinje"),
      svc("/keramicki-murali-za-kupatila", "keramicki-mozaici-za-kupatila"),
      svc("/usluge/keramicki-murali-za-kupatila", "keramicki-mozaici-za-kupatila"),
      svc("/usluge/kupatilski-murali", "keramicki-mozaici-za-kupatila"),
      svc("/dekorativni-stolovi-sa-keramikom", "dekorativni-stolovi-sa-keramikom"),
      svc("/usluge/dekorativni-stolovi", "dekorativni-stolovi-sa-keramikom"),
      svc("/keramicki-kucni-brojevi", "keramicki-kucni-brojevi"),
      svc("/usluge/kucni-brojevi", "keramicki-kucni-brojevi"),
      svc("/keramicki-mozaik-paneli", "keramicki-mozaik-paneli"),
      svc("/usluge/mozaik-paneli", "keramicki-mozaik-paneli"),
      { source: "/usluge", destination: "/#usluge", permanent: true },
      { source: "/faq", destination: "/#pitanja", permanent: true },
      { source: "/najčešća-pitanja", destination: "/#pitanja", permanent: true },
      { source: "/video-dekorativna-keramika", destination: "/galerija#video", permanent: true },
      { source: "/portfolio", destination: "/galerija", permanent: true },
      { source: "/portfolio/:path*", destination: "/galerija", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
    ];
  },

  // Headers za bolju sigurnost
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
