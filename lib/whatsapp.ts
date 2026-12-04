import { siteConfig } from "@/config/site";
import { CartItem } from "@/types";
import { formatPrice } from "./currency";

export function createOrderReference() { return `KAM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`; }
export function createWhatsAppUrl(fields: { name: string; phone: string; email?: string; address: string; city: string; instructions?: string; payment: string }, items: CartItem[]) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const reference = createOrderReference();
  const lines = items.map((item, index) => `${index + 1}. ${item.product.name}\n   ${item.color ? `Variation: ${item.color}\n   ` : ""}Quantity: ${item.quantity}\n   Unit Price: ${formatPrice(item.product.price)}\n   Total: ${formatPrice(item.product.price * item.quantity)}`).join("\n\n");
  const message = `Hello Kamea! I'd like to place an order.\n\nORDER REFERENCE: ${reference}\n\nCUSTOMER DETAILS\nName: ${fields.name}\nPhone: ${fields.phone}\nEmail: ${fields.email || "Not provided"}\nDelivery Address: ${fields.address}\nCity: ${fields.city}\n\nORDER DETAILS\n\n${lines}\n\nPAYMENT METHOD\n${fields.payment}\n\nORDER SUMMARY\nSubtotal: ${formatPrice(subtotal)}\nDelivery Fee: ${formatPrice(siteConfig.deliveryFee)}\nGRAND TOTAL: ${formatPrice(subtotal + siteConfig.deliveryFee)}\n\nAdditional Instructions:\n${fields.instructions || "Please contact me to confirm my order and provide the payment/delivery details."}\n\nThank you!`;
  return { url: `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`, reference };
}
