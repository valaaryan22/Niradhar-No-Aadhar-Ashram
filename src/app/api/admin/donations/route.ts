import { NextRequest, NextResponse } from "next/server";
import { requireAdminAndDB } from "@/lib/api-auth";
import { Donation, Inquiry } from "@/models/Donation";

export async function GET(req: NextRequest) {
  const guard = await requireAdminAndDB();
  if ("error" in guard) return guard.error;

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const filter: Record<string, unknown> = {};
  if (status && status !== "all") {
    filter.status = status;
  }

  const [donations, inquiries] = await Promise.all([
    Donation.find(filter).sort({ createdAt: -1 }).limit(200).lean(),
    Inquiry.find({}).sort({ createdAt: -1 }).limit(100).lean(),
  ]);

  const paidTotal = donations
    .filter((d) => d.status === "paid")
    .reduce((sum, d) => sum + (d.amount || 0), 0);

  return NextResponse.json({
    donations,
    inquiries,
    stats: {
      totalCount: donations.length,
      paidCount: donations.filter((d) => d.status === "paid").length,
      pendingCount: donations.filter((d) => d.status === "pending_verification")
        .length,
      paidTotal,
      inquiryCount: inquiries.length,
    },
  });
}

export async function PATCH(req: NextRequest) {
  const guard = await requireAdminAndDB();
  if ("error" in guard) return guard.error;

  try {
    const body = await req.json();
    if (body.kind === "inquiry") {
      const updated = await Inquiry.findByIdAndUpdate(
        body.id,
        { status: body.status },
        { new: true }
      ).lean();
      return NextResponse.json({ success: true, inquiry: updated });
    }

    const update: Record<string, unknown> = { status: body.status };
    if (body.status === "paid") {
      update.verifiedAt = new Date();
      if (!body.receiptNumber) {
        const year = new Date().getFullYear();
        const suffix = Math.floor(100000 + Math.random() * 900000);
        update.receiptNumber = `NNA-${year}-${suffix}`;
      }
    }

    const updated = await Donation.findByIdAndUpdate(body.id, update, {
      new: true,
    }).lean();
    return NextResponse.json({ success: true, donation: updated });
  } catch (err) {
    console.error("Admin donation patch error:", err);
    return NextResponse.json(
      { error: "Failed to update record." },
      { status: 500 }
    );
  }
}
