import Link from "next/link";
import { formatPrice } from "@/lib/currency";
import { CartItem } from "@/types";

export function CartSummary({ items, subtotal }: { items: CartItem[]; subtotal: number }) {
  const quantity = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <aside className="border border-[#d6c6b5] bg-[#f5efe6] p-6 shadow-sm sm:p-8">
      <h2 className="font-serif text-2xl font-bold">Order summary</h2>
      <p className="mt-3 bg-white/60 px-3 py-2 text-sm font-semibold text-[#463528]">
        {items.length} {items.length === 1 ? "product" : "products"} · {quantity}{" "}
        {quantity === 1 ? "item" : "items"}
      </p>

      <ul className="mt-5 divide-y divide-[#dfd1c1]">
        {items.map((item) => (
          <li className="py-4 first:pt-0 last:pb-0" key={`${item.product.id}-${item.color || "no-color"}`}>
            <div className="flex justify-between gap-4">
              <p className="font-semibold text-[#463528]">{item.product.name}</p>
              <span className="shrink-0 font-bold text-[#463528]">
                {formatPrice(item.product.price * item.quantity)}
              </span>
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <li>
                <span className="block text-xs font-medium text-[#735f4c]">Color</span>
                <span className="font-semibold text-[#463528]">{item.color || "Not selected"}</span>
              </li>
              <li>
                <span className="block text-xs font-medium text-[#735f4c]">Quantity</span>
                <span className="font-semibold text-[#463528]">{item.quantity}</span>
              </li>
              <li>
                <span className="block text-xs font-medium text-[#735f4c]">Unit price</span>
                <span className="font-semibold text-[#463528]">{formatPrice(item.product.price)}</span>
              </li>
            </ul>
          </li>
        ))}
      </ul>

      <div className="flex justify-between border-t border-[#cdbda9] py-5 text-xl font-bold">
        <span>Total</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <Link
        href="/checkout"
        className="block bg-[#463528] py-4 text-center text-sm font-bold text-white hover:bg-[#795c46]"
      >
        Proceed to checkout
      </Link>
      <p className="mt-4 text-center text-xs leading-5 text-[#8d7863]">
        Orders are confirmed and completed with Kamea via WhatsApp.
      </p>
    </aside>
  );
}
