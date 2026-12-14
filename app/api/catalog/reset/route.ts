import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isOwnerEmail } from "@/lib/admin-auth";
import { productToRow, supabaseAuthUrl, supabaseRestUrl } from "@/lib/catalog-db";
import { products as demoProducts } from "@/data/products";

async function ownerToken() {
  const token = (await cookies()).get("kamea-access-token")?.value;
  if (!token) return null;
  const { url, key } = supabaseAuthUrl("user");
  const response = await fetch(url, { headers: { apikey: key, Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!response.ok) return null;
  const user = await response.json();
  return isOwnerEmail(user.email) ? token : null;
}

export async function POST() {
  try {
    const token = await ownerToken();
    if (!token) return NextResponse.json({ error: "Owner authentication required." }, { status: 403 });
    const { url, key } = supabaseRestUrl("products?id=not.is.null");
    const headers = { apikey: key, Authorization: `Bearer ${token}` };
    const deleted = await fetch(url, { method: "DELETE", headers, cache: "no-store" });
    if (!deleted.ok) return NextResponse.json({ error: "Unable to reset catalogue." }, { status: 502 });
    const inserted = await fetch(supabaseRestUrl("products").url, { method: "POST", headers: { ...headers, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(demoProducts.map(productToRow)), cache: "no-store" });
    if (!inserted.ok) return NextResponse.json({ error: "Unable to restore demo catalogue." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to reset catalogue." }, { status: 500 }); }
}
