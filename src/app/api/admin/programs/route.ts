import { NextRequest, NextResponse } from "next/server";
import { requireAdminAndDB } from "@/lib/api-auth";
import { Program } from "@/models/Program";
import { getProgramsData } from "@/lib/data";

export async function GET() {
  const programs = await getProgramsData({ includeInactive: true });
  return NextResponse.json({ programs });
}

export async function POST(req: NextRequest) {
  const guard = await requireAdminAndDB();
  if ("error" in guard) return guard.error;

  try {
    const body = await req.json();
    const slug =
      body.slug ||
      String(body.title || "program")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
        "-" +
        Date.now().toString().slice(-4);

    const program = await Program.create({ ...body, slug });
    return NextResponse.json({ success: true, program }, { status: 201 });
  } catch (err) {
    console.error("Create program error:", err);
    return NextResponse.json(
      { error: "Failed to create program." },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const guard = await requireAdminAndDB();
  if ("error" in guard) return guard.error;

  try {
    const body = await req.json();
    const { _id, ...fields } = body;
    const updated = await Program.findByIdAndUpdate(_id, fields, {
      new: true,
    }).lean();
    return NextResponse.json({ success: true, program: updated });
  } catch (err) {
    console.error("Update program error:", err);
    return NextResponse.json(
      { error: "Failed to update program." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const guard = await requireAdminAndDB();
  if ("error" in guard) return guard.error;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }
  await Program.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
