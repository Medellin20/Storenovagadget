import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/cart-context";

export const metadata: Metadata = {
  title: { default: "Nova — Tecnologia scelta con cura.", template: "%s · Nova" },
  description: "iPhone, console PlayStation, accessori e giochi selezionati con cura. Ordina facilmente su Nova.",
  applicationName: "Nova",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://nova.example"),
  openGraph: { title: "Nova — Tecnologia scelta con cura.", description: "Tecnologia selezionata con cura, ordini semplici.", type: "website", locale: "it_IT" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="it"><body><CartProvider>{children}</CartProvider></body></html>;
}
