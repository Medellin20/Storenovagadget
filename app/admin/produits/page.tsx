import type { Metadata } from "next";
import { ProductsManager } from "@/components/admin/products-manager";
export const metadata: Metadata = { title: "Gestione prodotti" };
export default function AdminProductsPage() { return <div><p className="eyebrow admin-eyebrow">La tua selezione</p><h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-.06em] sm:text-[40px]">Prodotti.</h1><p className="mb-7 mt-2 text-sm text-muted">Prezzi, varianti, immagini e disponibilità.</p><ProductsManager/></div>; }
