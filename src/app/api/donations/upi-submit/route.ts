import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Donation } from "@/models/Donation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const amount = Number(body.amount);
    const purpose = String(body.purpose || "General Ashram Support").trim();
    const donorName = String(body.donorName || "").trim();
    const donorWhatsapp = String(body.donorWhatsapp || "").trim();
    const donorEmail = String(body.donorEmail || "").trim();
    const donorPan = String(body.donorPan || "").trim().toUpperCase();
    const blessingNote = String(body.blessingNote || "").trim();
    const upiReferenceId = String(body.upiReferenceId || "").trim();
    const paymentMethod =
      body.paymentMethod === "bank_transfer" ? "bank_transfer" : "upi_qr";

    if (!Number.isFinite(amount) || amount < 1) {
      return NextResponse.json(
        { error: "Please enter a valid donation amount." },
        { status: 400 }
      );
    }

    if (!donorName || !donorWhatsapp || !donorEmail) {
      return NextResponse.json(
        { error: "Name, WhatsApp number, and Email are required." },
        { status: 400 }
      );
    }

    if (!upiReferenceId) {
      return NextResponse.json(
        { error: "Please enter your UPI Transaction ID / UTR Reference Number." },
        { status: 400 }
      );
    }

    const referenceAck = `UPI-${Date.now().toString().slice(-8)}`;
    const conn = await connectDB();

    if (!conn) {
      return NextResponse.json(
        { error: "Service is temporarily unavailable. Please try again shortly." },
        { status: 503 }
      );
    }

    const donation = await Donation.create({
      amount,
      currency: "INR",
      purpose,
      donorName,
      donorWhatsapp,
      donorEmail,
      donorPan,
      blessingNote,
      paymentMethod,
      upiReferenceId,
      status: "pending_verification",
      receiptNumber: referenceAck,
    });

    return NextResponse.json({
      success: true,
      donation,
      referenceAck,
    });
  } catch (err) {
    console.error("UPI donation submission error:", err);
    return NextResponse.json(
      { error: "Failed to record UPI/Bank donation." },
      { status: 500 }
    );
  }
}
