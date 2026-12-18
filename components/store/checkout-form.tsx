"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, LockKeyhole, TicketPercent } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/format";

export function CheckoutForm({ demoMode }: { demoMode: boolean }) {
  const { lines, subtotal, clear } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [orderReference, setOrderReference] = useState("");

  async function applyPromo() {
    setPromoMessage("");
    if (!promoCode.trim()) return;
    try {
      const response = await fetch("/api/promotions/validate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: promoCode, subtotal }) });
      const result = await response.json();
      if (!response.ok || !result.ok) { setDiscount(0); setPromoMessage(result.error ?? "Codice non valido."); return; }
      setPromoCode(result.code);
      setDiscount(Number(result.discount));
      setPromoMessage(`Codice applicato: −${formatPrice(Number(result.discount))}`);
    } catch { setDiscount(0); setPromoMessage("Verifica del codice non riuscita."); }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (demoMode) { setError("Ordine non inviato. Collega prima il progetto Supabase all’applicazione."); return; }
    if (!lines.length) { setError("Il carrello è vuoto."); return; }
    const form = new FormData(event.currentTarget);
    const customer = Object.fromEntries(form.entries());
    setLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer, promoCode: promoCode.trim() || undefined, items: lines.map((line) => ({ variantId: line.variant.id, quantity: line.quantity })) }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) { setError(result.error ?? "Impossibile registrare l’ordine."); return; }
      setOrderReference(result.order.reference);
      clear();
    } catch { setError("Errore di connessione. Il carrello è stato salvato."); }
    finally { setLoading(false); }
  }

  if (orderReference) return <div className="mx-auto max-w-xl rounded-[26px] border border-black/[.045] bg-white p-8 text-center sm:p-12"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf8f0] text-[#2f9469]"><CheckCircle2 size={30}/></div><p className="eyebrow mt-7 justify-center">Ordine confermato</p><h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-.06em]">Grazie per la fiducia.</h1><p className="mt-3 text-sm leading-6 text-muted">Abbiamo registrato il tuo ordine. Conserva il riferimento <strong className="text-ink">{orderReference}</strong>. Il team Nova ti contatterà per i prossimi passi.</p><Link href={`/paiement?reference=${encodeURIComponent(orderReference)}`} className="mt-7 inline-flex items-center justify-center rounded-full bg-[#16834b] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#11683b]">🔒 Paga in sicurezza</Link><br/><Link href="/catalogue" className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-xs font-bold text-white">Torna al negozio <ArrowRight size={15}/></Link></div>;

  if (!lines.length) return <div className="rounded-[22px] border border-black/[.045] bg-white p-8 text-center"><p className="font-display text-xl font-extrabold">Il carrello è vuoto.</p><Link href="/catalogue" className="mt-4 inline-flex text-xs font-bold text-brand underline underline-offset-4">Torna al catalogo</Link></div>;

  return <form onSubmit={submit} className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
    <div className="rounded-[22px] border border-black/[.045] bg-white p-5 sm:p-8">
      <h2 className="font-display text-xl font-extrabold tracking-[-.04em]">I tuoi dati</h2><p className="mt-1 text-xs text-muted">Ci servono per elaborare e preparare il tuo ordine.</p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="grid min-w-0 grid-cols-1 gap-1.5 text-xs font-semibold sm:col-span-2">Nome e cognome<input required name="full_name" autoComplete="name" minLength={2} maxLength={120} className="h-12 min-w-0 w-full rounded-xl border border-line px-4 font-normal outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10" placeholder="Giulia Rossi"/></label>
        <label className="grid min-w-0 grid-cols-1 gap-1.5 text-xs font-semibold">Indirizzo email<input required type="email" name="email" autoComplete="email" maxLength={254} className="h-12 min-w-0 w-full rounded-xl border border-line px-4 font-normal outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10" placeholder="giulia.rossi@example.it"/></label>
        <label className="grid min-w-0 grid-cols-1 gap-1.5 text-xs font-semibold">Telefono<input required type="tel" name="phone" autoComplete="tel" minLength={7} maxLength={30} className="h-12 min-w-0 w-full rounded-xl border border-line px-4 font-normal outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10" placeholder="+39 333 123 4567"/></label>
        <label className="grid min-w-0 grid-cols-1 gap-1.5 text-xs font-semibold sm:col-span-2">Indirizzo<input required name="address" autoComplete="street-address" maxLength={180} className="h-12 min-w-0 w-full rounded-xl border border-line px-4 font-normal outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10" placeholder="Via Roma 12"/></label>
        <label className="grid min-w-0 grid-cols-1 gap-1.5 text-xs font-semibold">CAP (5 cifre in Italia)<input required name="postal_code" inputMode="numeric" autoComplete="postal-code" maxLength={20} className="h-12 min-w-0 w-full rounded-xl border border-line px-4 font-normal outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10" placeholder="20121"/></label>
        <label className="grid min-w-0 grid-cols-1 gap-1.5 text-xs font-semibold">Città<input required name="city" autoComplete="address-level2" maxLength={100} className="h-12 min-w-0 w-full rounded-xl border border-line px-4 font-normal outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10" placeholder="Milano"/></label>
        <label className="grid min-w-0 grid-cols-1 gap-1.5 text-xs font-semibold sm:col-span-2">Paese<input required name="country" defaultValue="Italia" autoComplete="country-name" maxLength={80} className="h-12 min-w-0 w-full rounded-xl border border-line px-4 font-normal outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"/></label>
      </div>
      {demoMode && <div role="status" className="mt-6 rounded-xl border border-[#e4dcae] bg-[#fffbe9] p-4 text-xs leading-5 text-[#706234]">Modalità anteprima. Gli ordini saranno attivi dopo la configurazione di Supabase nelle variabili d’ambiente Netlify.</div>}
      {error && <div role="alert" className="mt-5 rounded-xl border border-[#f4cdca] bg-[#fff0ee] p-4 text-xs leading-5 text-[#a13f37]">{error}</div>}
      <p className="mt-5 text-[10px] leading-5 text-muted">Confermando richiedi la registrazione del tuo ordine. Le istruzioni per il pagamento saranno disponibili dopo la conferma.</p>
    </div>
    <aside className="rounded-[22px] border border-black/[.045] bg-white p-5 sm:p-6 lg:sticky lg:top-28"><h2 className="font-display text-lg font-extrabold tracking-[-.04em]">Riepilogo</h2><div className="mt-5 grid gap-3">{lines.map((line) => <div key={line.variant.id} className="flex items-start justify-between gap-3 text-xs"><span className="leading-5 text-muted">{line.product.name}<span className="block text-[10px]">{line.variant.value} × {line.quantity}</span></span><span className="shrink-0 font-semibold tabular-nums">{formatPrice((line.product.price + line.variant.priceDelta) * line.quantity)}</span></div>)}</div>
      <div className="mt-5 border-y border-line py-4"><label htmlFor="promo" className="mb-2 flex items-center gap-1.5 text-[11px] font-bold"><TicketPercent size={14} className="text-brand"/> Codice promozionale</label><div className="flex gap-2"><input id="promo" value={promoCode} onChange={(event) => setPromoCode(event.target.value)} maxLength={40} placeholder="Codice sconto" className="h-10 min-w-0 flex-1 rounded-full border border-line px-3 text-xs outline-none focus:border-brand"/><button type="button" onClick={applyPromo} className="rounded-full bg-[#f1f2f5] px-4 text-[10px] font-bold transition hover:bg-[#e7e9f3]">Applica</button></div>{promoMessage && <p aria-live="polite" className={`mt-2 text-[10px] ${discount ? "text-[#318065]" : "text-muted"}`}>{promoMessage}</p>}</div>
      <div className="mt-4 flex items-center justify-between text-xs"><span className="text-muted">Subtotale</span><span className="font-semibold tabular-nums">{formatPrice(subtotal)}</span></div>{discount > 0 && <div className="mt-2 flex items-center justify-between text-xs text-[#318065]"><span>Sconto</span><span>−{formatPrice(discount)}</span></div>}<div className="mt-4 flex items-center justify-between border-t border-line pt-4"><span className="text-sm font-bold">Totale stimato</span><span className="font-display text-xl font-extrabold tabular-nums">{formatPrice(Math.max(0, subtotal - discount))}</span></div>
      <button type="submit" disabled={loading} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:cursor-wait disabled:opacity-65">{loading ? "Salvataggio…" : "Conferma ordine"}<ArrowRight size={16}/></button><p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-muted"><LockKeyhole size={12}/> I tuoi dati restano riservati.</p>
    </aside>
  </form>;
}
