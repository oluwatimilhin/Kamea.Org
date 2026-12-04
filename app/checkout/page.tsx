import type { Metadata } from "next"; import { CheckoutForm } from "@/components/checkout/CheckoutForm";
export const metadata: Metadata = { title: "Checkout", description: "Complete your Kamea order and send it directly to WhatsApp." };
export default function CheckoutPage() { return <main><CheckoutForm/></main>; }
