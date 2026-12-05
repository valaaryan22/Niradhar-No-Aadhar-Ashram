import { NextResponse } from "next/server";
import { getAdminSession } from "./auth";
import { connectDB } from "./mongodb";

export async function requireAdminAndDB() {
  const session = await getAdminSession();
  if (!session) {
    return {
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  const conn = await connectDB();
  if (!conn) {
    return {
      error: NextResponse.json(
        { error: "Data service is currently unavailable." },
        { status: 503 }
      ),
    };
  }
  return { session, conn };
}
