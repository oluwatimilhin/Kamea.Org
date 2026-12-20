import { formatPrice } from "@/lib/currency";
import { CartItem } from "@/types";
import Image from "next/image";

export function OrderSummary({ items, subtotal }: { items: CartItem[]; subtotal: number }) {
  const quantity = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <aside className="border border-[#d6c6b5] bg-[#f5efe6] p-6 shadow-sm sm:p-8">
      <h2 className="font-serif text-2xl font-bold">Your order</h2>
      <p className="mt-3 bg-white/60 px-3 py-2 text-lg font-bold text-[#463528]">
        {items.length} {items.length === 1 ? "product" : "products"} · {quantity}{" "}
        {quantity === 1 ? "item" : "items"}
      </p>

      <ul className="mt-5 divide-y divide-[#dfd1c1]">
        {items.map((item) => (
          <li
            className="flex gap-3 py-4 first:pt-0 last:pb-0"
            key={`${item.product.id}-${item.color || "no-color"}`}
          >
            <div className="relative h-16 w-14 shrink-0 bg-[#eee6db]">
              <Image
                src={item.product.images[0]}
                alt={item.product.name}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex justify-between gap-3">
                <p className="text-lg font-bold text-[#463528]">{item.product.name}</p>
                <span className="shrink-0 text-lg font-bold text-[#463528]">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-lg font-bold text-[#463528]">
                <li className="flex justify-between gap-3">
                  <span>Color</span>
                  <span className="text-right">{item.color || "Not selected"}</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span>Quantity</span>
                  <span>{item.quantity}</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span>Unit price</span>
                  <span>{formatPrice(item.product.price)}</span>
                </li>
              </ul>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 border-t border-[#cdbda9] pt-5">
        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
      </div>
    </aside>
  );
}
