import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getRazorpayClient } from "@/lib/razorpay";
import { env, isRazorpayConfigured } from "@/lib/env";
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

    if (!Number.isFinite(amount) || amount < 1) {
      return NextResponse.json(
        { error: "Please enter a valid donation amount (minimum ₹1)." },
        { status: 400 }
      );
    }

    if (!donorName || !donorWhatsapp || !donorEmail) {
      return NextResponse.json(
        {
          error:
            "Full Name, WhatsApp Mobile Number, and Email Address are required for your 80G receipt.",
        },
        { status: 400 }
      );
    }

    if (!isRazorpayConfigured()) {
      return NextResponse.json(
        {
          error:
            "Online card/Razorpay checkout is currently unavailable. Please donate via the UPI QR Code or NEFT/RTGS.",
        },
        { status: 503 }
      );
    }

    const razorpay = getRazorpayClient();
    const amountPaise = Math.round(amount * 100);
    const receiptRef = `NNA-${Date.now().toString().slice(-8)}`;

    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt: receiptRef,
      notes: {
        purpose,
        donorName,
        donorWhatsapp,
        donorEmail,
        donorPan,
      },
    });

    const conn = await connectDB();
    let donationId: string | undefined;
    if (conn) {
      const donation = await Donation.create({
        amount,
        currency: "INR",
        purpose,
        donorName,
        donorWhatsapp,
        donorEmail,
        donorPan,
        blessingNote,
        paymentMethod: "razorpay",
        razorpayOrderId: order.id,
        status: "created",
      });
      donationId = String(donation._id);
    }

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: env.razorpayKeyId,
      donationId,
    });
  } catch (err) {
    console.error("Razorpay create-order error:", err);
    return NextResponse.json(
      { error: "Unable to initialize online payment. Please try UPI QR or try again." },
      { status: 500 }
    );
  }
}
