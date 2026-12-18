export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(amount);
}

export function orderReference(orderNumber: number | string): string {
  return `NV-${String(orderNumber).padStart(6, "0")}`;
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("it-IT", { timeZone: "Europe/Rome", dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export const italianMonth = new Intl.DateTimeFormat("it-IT", {
  timeZone: "Europe/Rome", month: "2-digit", year: "numeric",
});

export const statuses: { id: import("@/lib/types").OrderStatus; label: string }[] = [{ id: "pending", label: "Da elaborare" }, { id: "confirmed", label: "Confermato" }, { id: "preparing", label: "In preparazione" }, { id: "shipped", label: "Spedito" }, { id: "delivered", label: "Consegnato" }, { id: "cancelled", label: "Annullato" }];
