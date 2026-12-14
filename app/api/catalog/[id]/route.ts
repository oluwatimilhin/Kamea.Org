import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isOwnerEmail } from "@/lib/admin-auth";
import { supabaseAuthUrl, supabaseRestUrl } from "@/lib/catalog-db";

async function isOwner() {
  const token = (await cookies()).get("kamea-access-token")?.value;
  if (!token) return null;
  const { url, key } = supabaseAuthUrl("user");
  const response = await fetch(url, { headers: { apikey: key, Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!response.ok) return null;
  const user = await response.json();
  return isOwnerEmail(user.email) ? token : null;
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = await isOwner();
    if (!token) return NextResponse.json({ error: "Owner authentication required." }, { status: 403 });
    const { id } = await params;
    const { url, key } = supabaseRestUrl(`products?id=eq.${encodeURIComponent(id)}`);
    const response = await fetch(url, { method: "DELETE", headers: { apikey: key, Authorization: `Bearer ${token}` }, cache: "no-store" });
    if (!response.ok) return NextResponse.json({ error: "Unable to remove product." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to remove product." }, { status: 500 }); }
}
