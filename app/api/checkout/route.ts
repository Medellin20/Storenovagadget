import { italianText } from "@/lib/italian";
import { Resend } from "resend";
import { NextResponse, type NextRequest } from "next/server";
import { checkoutSchema } from "@/lib/validators";
import { createSupabaseAdmin } from "@/lib/supabase/admin";
import { hasSupabaseServerConfig } from "@/lib/supabase/env";
import { formatPrice, orderReference } from "@/lib/format";

export const runtime = "nodejs";

function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);
}

function errorResponse(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  if (!hasSupabaseServerConfig()) return errorResponse("Il negozio non è ancora collegato a Supabase. L’ordine non è stato registrato.", 503);
  let input: unknown;
  try { input = await request.json(); } catch { return errorResponse("Impossibile leggere il modulo d’ordine.", 400); }
  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Verifica i dati dell’ordine.", 400);

  const supabase = createSupabaseAdmin();
  const { data: savedOrder, error: saveError } = await supabase.rpc("place_order", {
    p_customer: parsed.data.customer,
    p_items: parsed.data.items.map((item) => ({ variant_id: item.variantId, quantity: item.quantity })),
    p_promo_code: parsed.data.promoCode || null,
  });

  if (saveError || !savedOrder || typeof savedOrder !== "object") {
    const message = saveError?.message ?? "Impossibile registrare l’ordine.";
    if (message.includes("insufficient_stock")) return errorResponse("La disponibilità è cambiata. Aggiorna il carrello e riprova.", 409);
    if (message.includes("invalid_promotion")) return errorResponse("Questo codice sconto non è più valido.", 400);
    if (message.includes("product_unavailable")) return errorResponse("Un prodotto nel carrello non è più disponibile.", 409);
    if (message.includes("invalid_customer") || message.includes("invalid_delivery") || message.includes("invalid_quantity")) return errorResponse("Verifica i recapiti e le quantità indicate.", 400);
    console.error("Errore durante il salvataggio dell’ordine in Supabase", { code: saveError?.code });
    return errorResponse("Impossibile registrare l’ordine. Riprova tra qualche istante.", 500);
  }

  const saved = savedOrder as { id?: string; order_number?: number; total?: number };
  if (!saved.id || !saved.order_number) return errorResponse("Ordine registrato, ma non è possibile recuperarne il riferimento.", 500);
  const reference = orderReference(saved.order_number);

  // La lecture détaillée et l’email arrivent après le retour réussi de la transaction place_order.
  const { data: order, error: detailsError } = await supabase.from("orders")
    .select("id,order_number,subtotal,discount_amount,total,promo_code,created_at,customer:customers(full_name,email,phone,address,postal_code,city,country),order_items(product_name,variant_name,variant_value,quantity,unit_price,line_total)")
    .eq("id", saved.id).single();

  let emailSent = false;
  if (detailsError || !order) {
    console.error("Ordine registrato, dettagli non disponibili per la notifica via email", { order: reference, code: detailsError?.code });
  } else if (process.env.RESEND_API_KEY && process.env.ALERT_EMAIL) {
    type CustomerInfo = { full_name: string; email: string; phone: string; address: string; postal_code: string; city: string; country: string };
    const customerRows = order.customer as unknown as CustomerInfo | CustomerInfo[] | null;
    const customer = Array.isArray(customerRows) ? customerRows[0] : customerRows;
    const items = (order.order_items as { product_name: string; variant_name: string; variant_value: string; quantity: number; unit_price: number; line_total: number }[]) ?? [];
    const linesText = items.map((item) => `${item.quantity} × ${italianText(item.product_name)} — ${italianText(item.variant_name)} ${italianText(item.variant_value)} (${formatPrice(Number(item.line_total))})`).join("\n");
    const linesHtml = items.map((item) => `<tr><td style="padding:10px 8px;border-bottom:1px solid #eee">${escapeHtml(italianText(item.product_name))}<br><span style="color:#777;font-size:12px">${escapeHtml(italianText(item.variant_name))} : ${escapeHtml(italianText(item.variant_value))}</span></td><td style="padding:10px 8px;border-bottom:1px solid #eee;text-align:center">${Number(item.quantity)}</td><td style="padding:10px 8px;border-bottom:1px solid #eee;text-align:right">${formatPrice(Number(item.line_total))}</td></tr>`).join("");
    const safeName = escapeHtml(customer?.full_name);
    const safeAddress = escapeHtml([customer?.address, `${customer?.postal_code ?? ""} ${customer?.city ?? ""}`, customer?.country].filter(Boolean).join(", "));
    const emailHtml = `<div style="font-family:Arial,sans-serif;color:#171923;max-width:680px;margin:auto"><div style="background:#171923;color:white;padding:24px 28px;border-radius:16px 16px 0 0"><p style="margin:0 0 8px;color:#aab3ff;font-size:12px;letter-spacing:2px;text-transform:uppercase">Nuovo ordine</p><h1 style="margin:0;font-size:26px">${escapeHtml(reference)}</h1></div><div style="padding:24px 28px;border:1px solid #eee;border-top:0"><h2 style="font-size:17px">${safeName}</h2><p style="line-height:1.7;color:#555">${escapeHtml(customer?.email)}<br>${escapeHtml(customer?.phone)}<br>${safeAddress}</p><table style="width:100%;border-collapse:collapse;margin:24px 0"><thead><tr><th style="text-align:left;padding:8px">Prodotto</th><th>Qtà</th><th style="text-align:right">Totale</th></tr></thead><tbody>${linesHtml}</tbody></table><p style="text-align:right;font-size:19px;font-weight:bold">Totale: ${formatPrice(Number(order.total))}</p></div></div>`;
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { error } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || "Nova Negozio <onboarding@resend.dev>",
        to: [process.env.ALERT_EMAIL],
        subject: `Nuovo ordine ${reference} · ${formatPrice(Number(order.total))}`,
        html: emailHtml,
        text: `Nuovo ordine ${reference}\nCliente: ${customer?.full_name}\nEmail: ${customer?.email}\nTelefono: ${customer?.phone}\nIndirizzo: ${safeAddress}\n\nProdotti:\n${linesText}\n\nTotale: ${formatPrice(Number(order.total))}`,
      });
      if (error) console.error("Resend ha rifiutato la notifica dell’ordine", { name: error.name, statusCode: error.statusCode });
      else emailSent = true;
    } catch (error) {
      console.error("Errore Resend dopo il salvataggio dell’ordine", error instanceof Error ? error.message : "unknown");
    }
  }

  return NextResponse.json({ ok: true, order: { id: saved.id, reference, total: Number(saved.total ?? order?.total ?? 0) }, emailSent }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
