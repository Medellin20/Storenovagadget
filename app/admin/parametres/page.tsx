import type { Metadata } from "next";
import { SettingsManager } from "@/components/admin/settings-manager";
export const metadata: Metadata = { title: "Impostazioni del negozio" };
export default function AdminSettingsPage() { return <div><p className="eyebrow admin-eyebrow">Configurazione</p><h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-.06em] sm:text-[40px]">Impostazioni.</h1><p className="mb-7 mt-2 text-sm text-muted">Recapiti, identità e regole generali.</p><SettingsManager/></div>; }
