import type { Metadata } from "next";
import { PromotionsManager } from "@/components/admin/promotions-manager";
export const metadata: Metadata = { title: "Promozioni" };
export default function AdminPromotionsPage() { return <div><p className="eyebrow admin-eyebrow">Iniziative commerciali</p><h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-.06em] sm:text-[40px]">Promozioni.</h1><p className="mb-7 mt-2 text-sm text-muted">Crea e monitora i codici usati nel negozio.</p><PromotionsManager/></div>; }
