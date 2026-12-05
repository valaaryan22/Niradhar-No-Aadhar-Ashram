import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const conn = await connectDB();
  return NextResponse.json({
    authenticated: true,
    email: session.email,
    persistenceReady: Boolean(conn),
  });
}
