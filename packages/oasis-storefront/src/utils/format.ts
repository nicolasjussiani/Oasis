import { STORE_INFO } from "../data/catalog";

export interface CartItem {
  key: string;
  productId: string;
  title: string;
  optionLabel?: string;
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
}

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function computeCartTotals(items: CartItem[]) {
  let subtotal = 0;
  let roshQty = 0;
  let totalItems = 0;

  for (const item of items) {
    subtotal += item.unitPrice * item.quantity;
    totalItems += item.quantity;
    if (item.title.toLowerCase().includes("rosh blend")) {
      roshQty += item.quantity;
    }
  }

  // Rosh Blend promo: 5 por R$ 80,00 (cada unidade sai R$ 20, desconto de R$ 20 a cada 5)
  const roshBundles = Math.floor(roshQty / 5);
  const discount = roshBundles * 20;
  const total = Math.max(0, subtotal - discount);

  return { subtotal, discount, total, totalItems, roshBundles };
}

export interface OrderDetails {
  customerName: string;
  fulfillment: "retirada" | "entrega";
  address: string;
  paymentMethod: string;
  notes: string;
}

export function buildWhatsAppUrl(
  items: CartItem[],
  details: OrderDetails
): string {
  const { subtotal, discount, total } = computeCartTotals(items);
  const lines: string[] = [];

  lines.push(`Olá *${STORE_INFO.name}*! Gostaria de fazer um pedido:`);
  lines.push("");

  for (const item of items) {
    const opt = item.optionLabel ? ` (${item.optionLabel})` : "";
    lines.push(
      `• ${item.quantity}x ${item.title}${opt} — ${formatBRL(
        item.unitPrice * item.quantity
      )}`
    );
  }

  lines.push("");
  if (discount > 0) {
    lines.push(`Subtotal: ${formatBRL(subtotal)}`);
    lines.push(`Promoção Rosh Blend (5 por R$ 80): -${formatBRL(discount)}`);
  }
  lines.push(`*Total estimado: ${formatBRL(total)}*`);
  lines.push("");
  lines.push(`*Nome:* ${details.customerName.trim() || "Não informado"}`);
  lines.push(
    `*Recebimento:* ${
      details.fulfillment === "entrega" ? "Entrega" : "Retirada na loja"
    }`
  );
  if (details.fulfillment === "entrega" && details.address.trim()) {
    lines.push(`*Endereço:* ${details.address.trim()}`);
  }
  lines.push(`*Pagamento:* ${details.paymentMethod}`);
  if (details.notes.trim()) {
    lines.push(`*Observações:* ${details.notes.trim()}`);
  }

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${text}`;
}
