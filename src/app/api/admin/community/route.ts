import { NextRequest, NextResponse } from "next/server";
import { requireAdminAndDB } from "@/lib/api-auth";
import { TeamMember, Testimonial } from "@/models/Community";
import { getTeamMembersData, getTestimonialsData } from "@/lib/data";

export async function GET() {
  const [team, testimonials] = await Promise.all([
    getTeamMembersData(true),
    getTestimonialsData(true),
  ]);
  return NextResponse.json({ team, testimonials });
}

export async function POST(req: NextRequest) {
  const guard = await requireAdminAndDB();
  if ("error" in guard) return guard.error;

  try {
    const body = await req.json();
    const { kind, ...fields } = body;
    if (kind === "testimonial") {
      const item = await Testimonial.create(fields);
      return NextResponse.json({ success: true, item }, { status: 201 });
    }
    const member = await TeamMember.create(fields);
    return NextResponse.json({ success: true, member }, { status: 201 });
  } catch (err) {
    console.error("Create community item error:", err);
    return NextResponse.json(
      { error: "Failed to create item." },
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
    if (kind === "testimonial") {
      const item = await Testimonial.findByIdAndUpdate(_id, fields, {
        new: true,
      }).lean();
      return NextResponse.json({ success: true, item });
    }
    const member = await TeamMember.findByIdAndUpdate(_id, fields, {
      new: true,
    }).lean();
    return NextResponse.json({ success: true, member });
  } catch (err) {
    console.error("Update community item error:", err);
    return NextResponse.json(
      { error: "Failed to update item." },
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
  if (kind === "testimonial") {
    await Testimonial.findByIdAndDelete(id);
  } else {
    await TeamMember.findByIdAndDelete(id);
  }
  return NextResponse.json({ success: true });
}
