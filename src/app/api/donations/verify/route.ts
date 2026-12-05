import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { Donation } from "@/models/Donation";

function generateReceiptNumber(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return `NNA-${year}-${suffix}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      donationId,
    } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: "Missing Razorpay payment verification parameters." },
        { status: 400 }
      );
    }

    const valid = verifyRazorpaySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!valid) {
      const conn = await connectDB();
      if (conn) {
        await Donation.findOneAndUpdate(
          { razorpayOrderId: razorpay_order_id },
          { status: "failed" }
        );
      }
      return NextResponse.json(
        { error: "Payment signature verification failed." },
        { status: 400 }
      );
    }

    const receiptNumber = generateReceiptNumber();
    const verifiedAt = new Date();
    const conn = await connectDB();
    let updatedDonation = null;

    if (conn) {
      const query = donationId
        ? { _id: donationId }
        : { razorpayOrderId: razorpay_order_id };

      updatedDonation = await Donation.findOneAndUpdate(
        query,
        {
          razorpayOrderId: razorpay_order_id,
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature,
          status: "paid",
          receiptNumber,
          verifiedAt,
        },
        { new: true }
      ).lean();
    }

    return NextResponse.json({
      verified: true,
      receiptNumber: updatedDonation?.receiptNumber || receiptNumber,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      donation: updatedDonation,
    });
  } catch (err) {
    console.error("Razorpay verify error:", err);
    return NextResponse.json(
      { error: "Failed to verify payment." },
      { status: 500 }
    );
  }
}
