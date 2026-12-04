import { NextResponse } from "next/server";

export async function POST() { const response = NextResponse.json({ ok: true }); response.cookies.delete("kamea-access-token"); response.cookies.delete("kamea-refresh-token"); return response; }
