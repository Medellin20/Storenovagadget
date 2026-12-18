import type { Metadata } from "next";
import { CustomersManager } from "@/components/admin/customers-manager";
export const metadata: Metadata = { title: "Gestione clienti" };
export default function AdminCustomersPage() { return <div><p className="eyebrow admin-eyebrow">Relazioni con i clienti</p><h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-.06em] sm:text-[40px]">Clienti.</h1><p className="mb-7 mt-2 text-sm text-muted">Recapiti e cronologia degli ordini.</p><CustomersManager/></div>; }
