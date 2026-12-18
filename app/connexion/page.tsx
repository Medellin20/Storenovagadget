import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";
import { hasSupabasePublicConfig } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "Accesso amministratore" };
type Params = Promise<{ reason?: string }>;

export default async function ConnexionPage({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const notice = params.reason === "unauthorized" ? "Hai effettuato l’accesso con un account senza il ruolo di amministratore Nova." : params.reason === "configuration" ? "Configurazione amministrativa incompleta. Verifica Supabase e la migrazione." : "";
  return <div className="min-h-screen bg-[radial-gradient(circle_at_20%_20%,#dbeafe_0,transparent_38%),radial-gradient(circle_at_90%_85%,#cffafe_0,transparent_30%)] px-4 py-12 sm:py-20"><LoginForm configured={hasSupabasePublicConfig()} notice={notice}/></div>;
}
