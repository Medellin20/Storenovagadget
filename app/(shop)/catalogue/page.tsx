import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/store/catalog-browser";
import { getProducts } from "@/lib/catalog";
import { productCategories } from "@/lib/categories";

export const metadata: Metadata = { title: "Catalogo", description: "Scopri la selezione Nova di iPhone, console PlayStation, accessori e giochi." };
type SearchParams = Promise<{ q?: string; categorie?: string; offres?: string }>;

export default async function CataloguePage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const products = await getProducts();
  const selectedCategory = params.categorie && productCategories.some((category) => category.slug === params.categorie) ? params.categorie : "tous";
  return <div className="page-shell pb-20 pt-12 sm:pt-16">
    <div className="mb-9 max-w-3xl"><p className="eyebrow">La selezione Nova</p><h1 className="font-display mt-4 text-[clamp(40px,7vw,68px)] font-extrabold leading-[.98] tracking-[-.07em]">Il prodotto giusto,<br className="hidden sm:block" /> al momento giusto.</h1><p className="mt-4 max-w-2xl text-sm leading-6 text-muted">Una selezione curata per la vita di tutti i giorni, il tempo libero e tutto ciò che ti appassiona.</p></div>
    {/* Reset local filters when navigation changes the requested selection. */}
    <CatalogBrowser key={JSON.stringify([selectedCategory, params.q ?? "", params.offres === "1"])} products={products} initialQuery={params.q ?? ""} initialCategory={selectedCategory} offersOnly={params.offres === "1"} />
  </div>;
}
