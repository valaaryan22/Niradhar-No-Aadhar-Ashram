import { NextRequest, NextResponse } from "next/server";
import { requireAdminAndDB } from "@/lib/api-auth";
import { deleteCloudinaryImage } from "@/lib/cloudinary";
import { MediaAsset } from "@/models/Donation";

export async function GET() {
  const guard = await requireAdminAndDB();
  if ("error" in guard) return guard.error;

  const assets = await MediaAsset.find({}).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ assets });
}

export async function DELETE(req: NextRequest) {
  const guard = await requireAdminAndDB();
  if ("error" in guard) return guard.error;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const asset = await MediaAsset.findById(id);
  if (asset) {
    await deleteCloudinaryImage(asset.publicId);
    await MediaAsset.findByIdAndDelete(id);
  }

  return NextResponse.json({ success: true });
}
