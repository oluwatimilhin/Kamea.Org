import { NextRequest, NextResponse } from "next/server";
import { isOwnerEmail } from "@/lib/admin-auth";

export async function proxy(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/admin") || request.nextUrl.pathname === "/admin/login" || request.nextUrl.pathname === "/admin/setup") return NextResponse.next();
  const accessToken = request.cookies.get("kamea-access-token")?.value;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (accessToken && supabaseUrl && supabaseAnonKey) {
    try {
      const response = await fetch(`${supabaseUrl}/auth/v1/user`, { headers: { apikey: supabaseAnonKey, Authorization: `Bearer ${accessToken}` }, cache: "no-store" });
      const user = await response.json();
      if (response.ok && isOwnerEmail(user.email)) return NextResponse.next();
    } catch {}
  }
  const loginUrl = new URL("/admin/login", request.url);
  loginUrl.searchParams.set("next", request.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = { matcher: ["/admin/:path*"] };
