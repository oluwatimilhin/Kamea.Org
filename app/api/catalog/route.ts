import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isOwnerEmail } from "@/lib/admin-auth";
import { productFromRow, productToRow, supabaseAuthUrl, supabaseRestUrl } from "@/lib/catalog-db";
import { Product } from "@/types";

async function ownerToken() {
  const token = (await cookies()).get("kamea-access-token")?.value;
  if (!token) return null;
  const { url, key } = supabaseAuthUrl("user");
  const response = await fetch(url, { headers: { apikey: key, Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!response.ok) return null;
  const user = await response.json();
  return isOwnerEmail(user.email) ? token : null;
}

export async function GET() {
  try {
    const { url, key } = supabaseRestUrl("products?select=*&order=created_at.desc");
    const response = await fetch(url, { headers: { apikey: key }, cache: "no-store" });
    if (!response.ok) return NextResponse.json({ error: "Unable to load catalogue." }, { status: 502 });
    return NextResponse.json({ products: (await response.json()).map(productFromRow) });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to load catalogue." }, { status: 500 }); }
}

export async function POST(request: Request) {
  try {
    const token = await ownerToken();
    if (!token) return NextResponse.json({ error: "Owner authentication required." }, { status: 403 });
    const product = await request.json() as Product;
    const { url, key } = supabaseRestUrl("products");
    const response = await fetch(url, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${token}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify(productToRow(product)), cache: "no-store" });
    if (!response.ok) { const error = await response.json().catch(() => null); return NextResponse.json({ error: error?.message || "Unable to save product. Run the Supabase catalogue SQL setup first." }, { status: 502 }); }
    return NextResponse.json({ product: productFromRow((await response.json())[0]) });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save product." }, { status: 500 }); }
}
