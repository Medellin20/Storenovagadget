import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Headphones, ShieldCheck, Truck } from "lucide-react";
import { ProductCard } from "@/components/store/product-card";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";

export function HomeHero() {
  return (
    <section className="page-shell nova-hero">
      <div className="nova-hero-copy animate-rise">
        <span className="nova-pill">La tecnologia che ti conquisterà</span>
        <h1 className="font-display">Stile.<br />Gioco.<br /><span>Tecnologia.</span></h1>
        <p>Prodotti che cambiano la tua giornata. Scopri iPhone, console e accessori scelti con cura a prezzi convenienti.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/catalogue" className="nova-primary focus-ring">Esplora il negozio <ArrowUpRight size={18} /></Link>
          <Link href="/catalogue?offres=1" className="nova-secondary focus-ring">Vedi offerte <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-9 flex items-center gap-3 text-xs text-muted"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-white"><BadgeCheck size={19} className="text-brand" /></span>Una selezione curata. Una scelta più semplice.</div>
      </div>
      <div className="nova-hero-visual animate-rise-delay">
        <div className="nova-orbit" />
        <div className="nova-visual-heading"><span>OGNI GIORNO, MEGLIO.</span><ArrowUpRight size={25} /></div>
        <img src="/images/iphone-16-pro.png" alt="iPhone 16 Pro" className="nova-hero-phone animate-float" />
        <Link href="/catalogue?categorie=smartphones" className="nova-hero-label"><span><small>DA SCOPRIRE</small><strong>Il tuo prossimo iPhone</strong></span><span className="nova-label-arrow"><ArrowUpRight size={22} /></span></Link>
        <Link href="/catalogue?categorie=consoles" className="nova-gaming-card"><img src="/images/dualsense-black.jpg" alt="Controller PlayStation DualSense" /><span><small>SPAZIO AL GIOCO</small><strong>Il mondo PlayStation</strong></span><ArrowUpRight size={18} /></Link>
      </div>
    </section>
  );
}

export function ServiceStrip() {
  const values = [
    { icon: Truck, title: "Ordini online", body: "Un percorso semplice e guidato" },
    { icon: ShieldCheck, title: "Dati protetti", body: "Ordina in tranquillità" },
    { icon: BadgeCheck, title: "Selezione accurata", body: "Prodotti scelti per te" },
    { icon: Headphones, title: "Assistenza", body: "Un team pronto ad ascoltarti" },
  ];
  return <div className="page-shell mt-9"><div className="grid grid-cols-2 gap-3 rounded-[22px] border border-line bg-white p-4 shadow-[0_12px_36px_rgba(30,60,100,.05)] sm:grid-cols-4 sm:gap-1 sm:px-6 sm:py-5">{values.map(({ icon: Icon, title, body }) => <div key={title} className="flex items-center gap-3 px-2 py-2 sm:px-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0e9fa] text-brand"><Icon size={18} strokeWidth={1.7} /></span><div><p className="text-[11px] font-bold sm:text-xs">{title}</p><p className="mt-1 text-[10px] text-muted sm:text-[11px]">{body}</p></div></div>)}</div></div>;
}

export function CategoryShowcase() {
  const categories = [
    { name: "iPhone", label: "Al passo con il tuo ritmo.", slug: "smartphones", image: "/images/iphone-16.jpg", icon: "01" },
    { name: "PlayStation", label: "Il gioco entra in una nuova dimensione.", slug: "consoles", image: "/images/ps5-console.png", icon: "02" },
    { name: "Accessori e giochi", label: "Gli accessori essenziali e i tuoi giochi preferiti.", slug: "accessoires", image: "/images/airpods-pro.jpg", icon: "03" },
  ];
  return <section className="page-shell section-space pb-8">
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">I mondi Nova</p><h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-.055em] sm:text-[40px]">A ciascuno il suo.</h2></div><Link href="/catalogue" className="inline-flex items-center gap-2 text-xs font-bold text-ink transition hover:text-brand">Esplora il catalogo <ArrowUpRight size={15} /></Link></div>
    <div className="grid gap-3 md:grid-cols-3">{categories.map((category, index) => <Link href={`/catalogue?categorie=${category.slug}`} key={category.slug} className={`group relative isolate flex min-h-[205px] flex-col justify-between overflow-hidden rounded-[22px] p-6 text-white shadow-[0_14px_35px_rgba(30,60,100,.08)] transition hover:-translate-y-1 sm:min-h-[230px] sm:p-8 ${index === 1 ? "bg-[#382354] !text-white" : index === 2 ? "bg-[#f9ded4] !text-ink" : "bg-[#e8e0f6] !text-ink"}`}>
      <img src={category.image} alt="" className="absolute -right-4 bottom-3 -z-10 h-[65%] w-[44%] object-contain opacity-80 mix-blend-luminosity transition duration-500 group-hover:scale-110" /><span className="text-[10px] font-bold uppercase tracking-[.16em] opacity-55">0{index + 1} / Collezione</span><div><h3 className="font-display text-2xl font-extrabold tracking-[-.05em]">{category.name}</h3><p className="mt-2 text-xs opacity-60">{category.label}</p><span className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold">Esplora <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span></div>
    </Link>)}</div>
  </section>;
}

export function FeaturedProducts({ products }: { products: Product[] }) {
  const featured = products.filter((product) => product.featured).slice(0, 4);
  return <section className="page-shell section-space pt-14">
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">La scelta della redazione</p><h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-.055em] sm:text-[40px]">I prodotti del momento.</h2><p className="mt-2 text-sm text-muted">I prodotti giusti, con i dettagli che contano.</p></div><Link href="/catalogue" className="inline-flex items-center gap-2 text-xs font-bold transition hover:text-brand">Tutto il catalogo <ArrowRight size={15} /></Link></div>
    {featured.length ? <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{featured.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div> : <div className="rounded-2xl border border-dashed border-line bg-white p-10 text-center text-sm text-muted">Nuovi prodotti in arrivo.</div>}
  </section>;
}

export function PromoFeature({ product }: { product?: Product }) {
  return <section className="page-shell pb-10 pt-5">
    <div className="relative grid overflow-hidden rounded-[26px] bg-[#e9e0f4] sm:grid-cols-[1.2fr_.8fr]">
      <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10 lg:p-14"><span className="eyebrow">L’offerta della settimana</span><h2 className="font-display mt-4 max-w-[560px] text-3xl font-extrabold leading-[1.05] tracking-[-.06em] sm:text-5xl">Le migliori offerte<br />senza compromessi.</h2><p className="mt-4 max-w-[440px] text-sm leading-6 text-[#52627a]">Scopri una selezione di prodotti a prezzi convenienti per la casa, il tempo libero e molto altro.</p><Link href="/catalogue?offres=1" className="mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-ink px-5 py-3 text-xs font-bold text-white transition hover:bg-brand">Scopri le offerte <ArrowRight size={15} /></Link></div>
      {product ? <div className="relative min-h-[260px] bg-[#f3eef8] p-8 sm:min-h-[340px]"><img src={product.imageUrl} alt={product.name} className="absolute inset-0 h-full w-full object-contain p-8 transition duration-500 hover:scale-[1.03]"/><div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-2 text-xs font-bold shadow-sm">{product.name} · da {formatPrice(product.price)}</div></div> : <div className="min-h-[260px] bg-gradient-to-br from-[#e3d4f5] via-[#f9ded4] to-[#d4bcea]" />}
    </div>
  </section>;
}
