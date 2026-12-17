import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  deleteWatch,
  getAllWatches,
  saveUploadedImage,
  saveWatch,
} from "@/lib/store";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const items = await getAllWatches();
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const id = (formData.get("id") as string | null) || undefined;
    const name = ((formData.get("name") as string | null) || "").trim();
    const category = ((formData.get("category") as string | null) || "").trim();
    const price = ((formData.get("price") as string | null) || "").trim();
    const description = (
      (formData.get("description") as string | null) || ""
    ).trim();
    const published = formData.get("published") === "true";

    if (!name || !category || !description) {
      return NextResponse.json(
        { error: "Name, category, and description are required." },
        { status: 400 }
      );
    }

    let image = ((formData.get("existingImage") as string | null) || "").trim();
    const file = formData.get("imageFile");
    if (file instanceof File && file.size > 0) {
      image = await saveUploadedImage(file, "watches");
    }

    const saved = await saveWatch({
      id,
      name,
      category,
      price: price || undefined,
      description,
      image: image || undefined,
      published,
    });

    return NextResponse.json({ item: saved }, { status: id ? 200 : 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save watch.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as { id?: string; published?: boolean };
    if (!body.id) {
      return NextResponse.json({ error: "Missing id." }, { status: 400 });
    }
    const items = await getAllWatches();
    const existing = items.find((i) => i.id === body.id);
    if (!existing) {
      return NextResponse.json({ error: "Not found." }, { status: 404 });
    }
    const updated = await saveWatch({
      ...existing,
      published: Boolean(body.published),
    });
    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json({ error: "Update failed." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id." }, { status: 400 });
  }
  const removed = await deleteWatch(id);
  return NextResponse.json({ ok: removed });
}
