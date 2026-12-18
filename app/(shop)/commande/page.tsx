import type { Metadata } from "next";
import { CheckoutForm } from "@/components/store/checkout-form";
import { isDemoCatalog } from "@/lib/catalog";

export const metadata: Metadata = { title: "Completa il mio ordine" };
export default async function CommandePage() {
  const demoMode = await isDemoCatalog();
  return <div className="page-shell pb-20 pt-12 sm:pt-16"><p className="eyebrow">Un ultimo dettaglio</p><h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-.06em] sm:text-5xl">Completa l’ordine.</h1><p className="mb-8 mt-3 text-sm text-muted">Inserisci i tuoi dati, al resto pensiamo noi.</p><CheckoutForm demoMode={demoMode}/></div>;
}
