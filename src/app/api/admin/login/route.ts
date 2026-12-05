import { NextRequest, NextResponse } from "next/server";
import {
  createAdminToken,
  getSessionCookieConfig,
  verifyAdminCredentials,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "");
    const password = String(body.password || "");

    if (!verifyAdminCredentials(email, password)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = createAdminToken(email);
    const res = NextResponse.json({ success: true, email });
    res.cookies.set(getSessionCookieConfig(token));
    return res;
  } catch {
    return NextResponse.json(
      { error: "Login request failed." },
      { status: 400 }
    );
  }
}
