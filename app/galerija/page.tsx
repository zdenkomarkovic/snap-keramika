import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/constants";
import { Gallery } from "@/components/gallery/Gallery";
import { CtaBand, PageHero, VideoGrid } from "@/components/sections/Shared";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = buildMetadata({
  title: "Galerija idejnih rešenja od keramike",
  description:
    "Galerija idejnih rešenja: dekorativne pločice za kuhinje i kupatila, stolovi sa keramičkom pločom, kućni brojevi, mozaik paneli i table sa natpisima. Beograd.",
  url: `${SITE_URL}/galerija`,
});

export default function GalleryPage() {
  return (
    <main>
      <PageHero
        dark
        eyebrow="Galerija"
        title="Galerija: dekorativne pločice, mozaici i stolovi od keramike"
        text="Neka idejna rešenja za kuhinje, kupatila, stolove, kućne brojeve i table. Kliknite na sliku da je uvećate."
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Gallery pageSize={12} />
        </div>
      </section>
      <section id="video" className="bg-ink py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            light
            eyebrow="Video galerija"
            title="Keramika u pokretu"
          />
          <div className="mt-10">
            <VideoGrid />
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
