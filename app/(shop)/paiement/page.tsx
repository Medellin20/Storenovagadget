import type { Metadata } from "next";
import Link from "next/link";
import { CopyRibButton } from "@/components/store/copy-rib-button";
import { getPaymentSettings } from "@/lib/store-settings";

export const metadata: Metadata = { title: "Pagamento", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PaymentPage({ searchParams }: { searchParams: Promise<{ reference?: string }> }) {
  const settings = await getPaymentSettings();
  const { reference: rawReference } = await searchParams;
  const reference = typeof rawReference === "string" && /^NV-\d{1,12}$/.test(rawReference) ? rawReference : null;
  return <div className="page-shell py-12 sm:py-20"><section className="mx-auto max-w-xl rounded-[26px] border border-black/[.045] bg-white p-6 sm:p-10">
    <h1 className="font-display text-3xl font-extrabold tracking-[-.05em]">🔒 Il tuo pagamento</h1>
    {reference && <p className="mt-3 text-sm text-muted">Riferimento ordine: <strong className="text-ink">{reference}</strong></p>}
    {!settings ? <p role="status" className="mt-6 rounded-xl bg-paper p-4 text-sm leading-6">Le istruzioni di pagamento non sono ancora disponibili. Contatta il negozio prima di pagare.</p> : settings.payment_mode === "rib" ? <div className="mt-7">
      <h2 className="text-lg font-bold">Pagamento tramite bonifico bancario</h2><p className="mt-2 text-sm leading-6 text-muted">Per effettuare il bonifico, usa le coordinate bancarie riportate qui sotto.</p>
      <dl className="mt-5 grid gap-4 rounded-2xl bg-paper p-5"><div><dt className="text-xs text-muted">Intestatario del conto</dt><dd className="mt-1 break-words font-semibold">{settings.payment_account_holder}</dd></div><div><dt className="text-xs text-muted">IBAN</dt><dd className="mt-1 break-all font-mono text-sm font-semibold select-all">{settings.payment_iban.replace(/(.{4})/g, "$1 ").trim()}</dd></div><div><dt className="text-xs text-muted">BIC</dt><dd className="mt-1 font-mono text-sm font-semibold select-all">{settings.payment_bic}</dd></div></dl>
      <CopyRibButton holder={settings.payment_account_holder} iban={settings.payment_iban} bic={settings.payment_bic}/>
    </div> : <div className="mt-7"><h2 className="text-lg font-bold">Pagamento online</h2><p className="mt-2 text-sm leading-6 text-muted">Prosegui sul sito del nostro fornitore di servizi per pagare l’ordine.</p><a href={settings.payment_url} rel="noreferrer" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-[#16834b] px-6 text-sm font-bold text-white transition hover:bg-[#11683b]">🔒 Vai al pagamento sicuro</a></div>}
    <Link href="/catalogue" className="mt-6 inline-flex text-xs font-bold text-brand">Torna al negozio →</Link>
  </section></div>;
}
