import type { Metadata } from "next";
import { OrdersManager } from "@/components/admin/orders-manager";
export const metadata: Metadata = { title: "Gestione ordini" };
export default function AdminOrdersPage() { return <div><p className="eyebrow admin-eyebrow">Attività</p><h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-.06em] sm:text-[40px]">Ordini.</h1><p className="mb-7 mt-2 text-sm text-muted">Segui ogni ordine e aggiornane lo stato.</p><OrdersManager/></div>; }
