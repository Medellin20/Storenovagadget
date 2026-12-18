import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell py-24 text-center">
      <p className="eyebrow justify-center">404</p>
      <h1 className="font-display my-6 text-3xl font-extrabold">Pagina non trovata</h1>
      <Link href="/catalogue" className="font-semibold text-brand underline">Torna al catalogo</Link>
    </main>
  );
}
