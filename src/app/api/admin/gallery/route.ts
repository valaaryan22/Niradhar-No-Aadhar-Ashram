import { NextRequest, NextResponse } from "next/server";
import { requireAdminAndDB } from "@/lib/api-auth";
import { GalleryItem } from "@/models/GalleryItem";
import { VideoStory } from "@/models/Community";
import { getGalleryData, getVideoStoriesData } from "@/lib/data";

export async function GET() {
  const [gallery, videos] = await Promise.all([
    getGalleryData({ includeInactive: true }),
    getVideoStoriesData(true),
  ]);
  return NextResponse.json({ gallery, videos });
}

export async function POST(req: NextRequest) {
  const guard = await requireAdminAndDB();
  if ("error" in guard) return guard.error;

  try {
    const body = await req.json();
    if (body.kind === "video") {
      const { kind, ...data } = body;
      void kind;
      const video = await VideoStory.create(data);
      return NextResponse.json({ success: true, video }, { status: 201 });
    }
    const item = await GalleryItem.create(body);
    return NextResponse.json({ success: true, item }, { status: 201 });
  } catch (err) {
    console.error("Create gallery error:", err);
    return NextResponse.json(
      { error: "Failed to create gallery item." },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const guard = await requireAdminAndDB();
  if ("error" in guard) return guard.error;

  try {
    const body = await req.json();
    const { _id, kind, ...fields } = body;
    if (kind === "video") {
      const video = await VideoStory.findByIdAndUpdate(_id, fields, {
        new: true,
      }).lean();
      return NextResponse.json({ success: true, video });
    }
    const item = await GalleryItem.findByIdAndUpdate(_id, fields, {
      new: true,
    }).lean();
    return NextResponse.json({ success: true, item });
  } catch (err) {
    console.error("Update gallery error:", err);
    return NextResponse.json(
      { error: "Failed to update gallery item." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const guard = await requireAdminAndDB();
  if ("error" in guard) return guard.error;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const kind = searchParams.get("kind");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  if (kind === "video") {
    await VideoStory.findByIdAndDelete(id);
  } else {
    await GalleryItem.findByIdAndDelete(id);
  }
  return NextResponse.json({ success: true });
}
