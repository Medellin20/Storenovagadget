import type { Metadata } from "next";
import { CartPage } from "@/components/store/cart-page";

export const metadata: Metadata = { title: "Carrello" };
export default function PanierPage() { return <CartPage />; }
