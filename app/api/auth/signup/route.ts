import { NextResponse } from "next/server";
import { authCookieOptions, supabaseAuthRequest } from "@/lib/supabase-auth";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    if (!email || !password || password.length < 6) return NextResponse.json({ error: "Use a valid email and a password of at least 6 characters." }, { status: 400 });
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
