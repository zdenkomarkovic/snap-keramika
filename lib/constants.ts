// Globalne konstante sajta
// Ove vrednosti se koriste za SEO, metadata, itd.

// Bez završne kose crte, da se ne dobije "https://domen.rs//galerija".
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.dekorativnakeramika.rs"
)
  .trim()
  .replace(/\/+$/, "");

export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME ?? "SNAP Dekorativna Keramika";

// Dodaj ostale konstante koje su specifične za projekat
// export const SITE_DESCRIPTION = "";
// export const SITE_AUTHOR = "";
// export const SOCIAL_TWITTER = "";
// export const SOCIAL_INSTAGRAM = "";
