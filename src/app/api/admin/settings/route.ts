import { NextRequest, NextResponse } from "next/server";
import { requireAdminAndDB } from "@/lib/api-auth";
import { getSiteSettingsData } from "@/lib/data";
import { SiteSettings } from "@/models/SiteSettings";

export async function GET() {
  const settings = await getSiteSettingsData();
  return NextResponse.json({ settings });
}

export async function PUT(req: NextRequest) {
  const guard = await requireAdminAndDB();
  if ("error" in guard) return guard.error;

  try {
    const body = await req.json();
    const { _id, __v, key, createdAt, updatedAt, ...updateFields } = body;
    void _id;
    void __v;
    void key;
    void createdAt;
    void updatedAt;

    const updated = await SiteSettings.findOneAndUpdate(
      { key: "default" },
      { $set: updateFields },
      { new: true, upsert: true }
    ).lean();

    return NextResponse.json({ success: true, settings: updated });
  } catch (err) {
    console.error("Update settings error:", err);
    return NextResponse.json(
      { error: "Failed to update site settings." },
      { status: 500 }
    );
  }
}
