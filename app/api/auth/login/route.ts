import { NextResponse } from "next/server";
import { authCookieOptions, supabaseAuthRequest } from "@/lib/supabase-auth";
import { isOwnerEmail } from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    if (!email || !password) return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    if (!isOwnerEmail(email)) return NextResponse.json({ error: "Unable to sign in with these credentials." }, { status: 401 });
    const response = await supabaseAuthRequest("token?grant_type=password", { email, password });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data.error_description || data.msg || "Unable to sign in." }, { status: 401 });
    const result = NextResponse.json({ ok: true });
    result.cookies.set("kamea-access-token", data.access_token, authCookieOptions(data.expires_in || 3600));
    result.cookies.set("kamea-refresh-token", data.refresh_token, authCookieOptions(60 * 60 * 24 * 30));
    return result;
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to sign in." }, { status: 500 }); }
}
