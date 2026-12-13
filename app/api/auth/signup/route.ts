import { NextResponse } from "next/server";

export async function POST() { return NextResponse.json({ error: "Account creation is disabled. Only the store owner can access the admin area." }, { status: 403 }); }
