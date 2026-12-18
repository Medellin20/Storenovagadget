export const productCategories = [
  { slug: "smartphones", name: "iPhone" },
  { slug: "consoles", name: "Console" },
  { slug: "audio", name: "Audio" },
  { slug: "accessoires", name: "Accessori e giochi" },
];

export function categoryDisplayName(slug?: string, fallback = "Accessori e giochi") {
  return productCategories.find((category) => category.slug === slug)?.name ?? fallback;
}
