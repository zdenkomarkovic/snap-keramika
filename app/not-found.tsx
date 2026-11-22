import { buildMetadata } from "@/lib/metadata";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Stranica nije pronađena",
  noIndex: true,
});

export default function NotFoundPage() {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-cream px-5 pt-24 text-center">
      <div>
        <p className="eyebrow">Greška 404</p>
        <h1 className="mt-3 text-5xl font-semibold md:text-7xl">
          Ova pločica nedostaje
        </h1>
        <p className="mt-4 text-ink-soft">Stranica nije pronađena.</p>
        <Link href="/" className="btn btn-primary mt-8">
          Vrati se na početnu
        </Link>
      </div>
    </main>
  );
}
