import { NextResponse } from "next/server";
import { isOwnerEmail } from "@/lib/admin-auth";
import { authCookieOptions, supabaseAuthRequest } from "@/lib/supabase-auth";

export async function POST(request: Request) {
  try {
    const { email, password, setupToken } = await request.json();
    const expectedToken = process.env.KAMEA_ADMIN_SETUP_TOKEN?.trim();
    if (!expectedToken || typeof setupToken !== "string" || setupToken.trim() !== expectedToken) return NextResponse.json({ error: "This private setup link is invalid or expired." }, { status: 403 });
    if (!isOwnerEmail(email)) return NextResponse.json({ error: "Only the configured store owner can create this account." }, { status: 403 });
    if (!password || password.length < 6) return NextResponse.json({ error: "Use a password of at least 6 characters." }, { status: 400 });
    const response = await supabaseAuthRequest("signup", { email, password });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data.msg || data.error_description || "Unable to create account." }, { status: 400 });
    const result = NextResponse.json({ ok: true, needsConfirmation: !data.access_token });
    if (data.access_token) {
      result.cookies.set("kamea-access-token", data.access_token, authCookieOptions(data.expires_in || 3600));
      result.cookies.set("kamea-refresh-token", data.refresh_token, authCookieOptions(60 * 60 * 24 * 30));
    }
    return result;
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to create account." }, { status: 500 }); }
}
