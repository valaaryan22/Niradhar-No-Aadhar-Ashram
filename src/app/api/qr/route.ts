import { NextRequest, NextResponse } from "next/server";
import QRCode from "qrcode";
import { getSiteSettingsData } from "@/lib/data";

export async function GET(req: NextRequest) {
  try {
    const settings = await getSiteSettingsData();
    const { searchParams } = new URL(req.url);
    const amountParam = Number(searchParams.get("amount") || "0");
    const purpose = searchParams.get("purpose") || "Ashram Seva Donation";

    const upiParams = new URLSearchParams({
      pa: settings.upiId,
      pn: settings.upiPayeeName || settings.siteName,
      cu: "INR",
      tn: purpose.slice(0, 50),
    });

    if (amountParam > 0 && Number.isFinite(amountParam)) {
      upiParams.set("am", amountParam.toFixed(2));
    }

    const upiUri = `upi://pay?${upiParams.toString()}`;
    const generatedQrDataUrl = await QRCode.toDataURL(upiUri, {
      width: 420,
      margin: 2,
      color: {
        dark: "#5e1700",
        light: "#ffffff",
      },
    });

    return NextResponse.json({
      upiId: settings.upiId,
      upiPayeeName: settings.upiPayeeName,
      upiUri,
      customQrImageUrl: settings.upiQrImageUrl || "",
      generatedQrDataUrl,
    });
  } catch (err) {
    console.error("QR generation error:", err);
    return NextResponse.json(
      { error: "Failed to generate UPI QR code" },
      { status: 500 }
    );
  }
}
