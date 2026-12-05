import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { verifyRazorpayWebhookSignature } from "@/lib/razorpay";
import { Donation } from "@/models/Donation";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") || "";

    if (!verifyRazorpayWebhookSignature(rawBody, signature)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const event = JSON.parse(rawBody);
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ received: true, dbConnected: false });
    }

    if (event.event === "payment.captured") {
      const payment = event.payload?.payment?.entity;
      if (payment?.order_id) {
        const year = new Date().getFullYear();
        const suffix = Math.floor(100000 + Math.random() * 900000);
        await Donation.findOneAndUpdate(
          { razorpayOrderId: payment.order_id },
          {
            status: "paid",
            razorpayPaymentId: payment.id,
            verifiedAt: new Date(),
            $setOnInsert: { receiptNumber: `NNA-${year}-${suffix}` },
          }
        );
      }
    } else if (event.event === "payment.failed") {
      const payment = event.payload?.payment?.entity;
      if (payment?.order_id) {
        await Donation.findOneAndUpdate(
          { razorpayOrderId: payment.order_id },
          { status: "failed" }
        );
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Razorpay webhook error:", err);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
