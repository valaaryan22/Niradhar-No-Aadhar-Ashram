import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Inquiry } from "@/models/Donation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const type = ["rescue", "volunteer", "general"].includes(body.type)
      ? body.type
      : "general";
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const location = String(body.location || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Name, phone number, and message are required." },
        { status: 400 }
      );
    }

    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json(
        {
          error:
            "Database is not configured yet. Please call our 24/7 Rescue Helpline directly.",
        },
        { status: 503 }
      );
    }

    const inquiry = await Inquiry.create({
      type,
      name,
      phone,
      email,
      location,
      message,
      status: "new",
    });

    return NextResponse.json({ success: true, inquiry }, { status: 201 });
  } catch (err) {
    console.error("Inquiry submission error:", err);
    return NextResponse.json(
      { error: "Failed to submit request." },
      { status: 500 }
    );
  }
}
