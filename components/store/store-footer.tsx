import Link from "next/link";
import { ArrowUpRight, Camera, ShieldCheck } from "lucide-react";
import { NovaMark } from "@/components/store/brand";

export function StoreFooter({ storeName = "Nova", supportEmail = "bonjour@nova.example" }: { storeName?: string; supportEmail?: string }) {
  return (
    <footer className="mt-16 bg-[#291b3b] text-white">
      <div className="page-shell grid gap-12 py-14 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:py-20">
        <div><NovaMark light label={storeName} /><p className="mt-5 max-w-[270px] text-sm leading-6 text-white/55">Tecnologia scelta con cura. Informazioni chiare e ordini semplici.</p><div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-[11px] text-white/70"><ShieldCheck size={14} className="text-[#edac98]" /> Pagamento sicuro all’attivazione del servizio</div></div>
        <div><h3 className="text-xs font-bold uppercase tracking-[.12em] text-white/45">Negozio</h3><div className="mt-5 grid gap-3 text-sm text-white/75"><Link href="/catalogue?categorie=smartphones">iPhone</Link><Link href="/catalogue?categorie=consoles">Console</Link><Link href="/catalogue?categorie=accessoires">Accessori e giochi</Link><Link href="/catalogue">Tutte le offerte</Link></div></div>
        <div><h3 className="text-xs font-bold uppercase tracking-[.12em] text-white/45">Aiuto</h3><div className="mt-5 grid gap-3 text-sm text-white/75"><a href={`mailto:${supportEmail}`}>Contattaci <ArrowUpRight size={13} className="ml-1 inline" /></a><span>Modalità di spedizione</span><span>Condizioni di reso</span><span>Informazioni sulla garanzia</span></div></div>
        <div><h3 className="text-xs font-bold uppercase tracking-[.12em] text-white/45">Segui Nova</h3><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-white/75"><Camera size={16} /> Instagram <ArrowUpRight size={13} /></a><p className="mt-6 text-xs leading-5 text-white/40">Le condizioni definitive di vendita e spedizione vanno inserite prima della pubblicazione.</p></div>
      </div>
        <div className="border-t border-white/10"><div className="page-shell flex flex-col gap-2 py-5 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} {storeName}. Tutti i diritti riservati.</span><span>Un negozio per scegliere in tutta tranquillità.</span></div></div>
    </footer>
  );
}
