import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { uploadImageBuffer, uploadImageFromUrl } from "@/lib/cloudinary";
import { isCloudinaryConfigured } from "@/lib/env";
import { MediaAsset } from "@/models/Donation";

export async function POST(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        { error: "Media upload service is not configured." },
        { status: 503 }
      );
    }

    const contentType = req.headers.get("content-type") || "";
    let uploaded;
    let folder = "general";
    let altText = "";
    let usedIn = "general";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file");
      folder = String(formData.get("folder") || "general");
      altText = String(formData.get("altText") || "");
      usedIn = String(formData.get("usedIn") || folder);

      if (!file || !(file instanceof File)) {
        return NextResponse.json(
          { error: "Image file is required." },
          { status: 400 }
        );
      }

      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      uploaded = await uploadImageBuffer(buffer, { folder });
    } else {
      const body = await req.json();
      const remoteUrl = String(body.remoteUrl || "").trim();
      folder = String(body.folder || "general");
      altText = String(body.altText || "");
      usedIn = String(body.usedIn || folder);

      if (!remoteUrl) {
        return NextResponse.json(
          { error: "Image file or URL is required." },
          { status: 400 }
        );
      }

      uploaded = await uploadImageFromUrl(remoteUrl, { folder });
    }

    const conn = await connectDB();
    let asset = null;
    if (conn) {
      asset = await MediaAsset.findOneAndUpdate(
        { publicId: uploaded.publicId },
        {
          url: uploaded.url,
          publicId: uploaded.publicId,
          folder,
          width: uploaded.width,
          height: uploaded.height,
          format: uploaded.format,
          bytes: uploaded.bytes,
          altText,
          usedIn,
        },
        { upsert: true, new: true }
      ).lean();
    }

    return NextResponse.json({
      success: true,
      url: uploaded.url,
      publicId: uploaded.publicId,
      width: uploaded.width,
      height: uploaded.height,
      asset,
    });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: "Failed to upload image." },
      { status: 500 }
    );
  }
}
