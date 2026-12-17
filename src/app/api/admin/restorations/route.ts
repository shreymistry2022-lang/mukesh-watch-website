import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  deleteRestoration,
  getAllRestorations,
  saveRestoration,
  saveUploadedImage,
} from "@/lib/store";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const items = await getAllRestorations();
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const id = (formData.get("id") as string | null) || undefined;
    const title = ((formData.get("title") as string | null) || "").trim();
    const watchType = ((formData.get("watchType") as string | null) || "").trim();
    const originalCondition = (
      (formData.get("originalCondition") as string | null) || ""
    ).trim();
    const repairWork = ((formData.get("repairWork") as string | null) || "").trim();
    const description = (
      (formData.get("description") as string | null) || ""
    ).trim();
    const completionDate = (
      (formData.get("completionDate") as string | null) || ""
    ).trim();
    const published = formData.get("published") === "true";

    if (!title || !watchType || !originalCondition || !repairWork || !description) {
      return NextResponse.json(
        { error: "Please fill in all required project fields." },
        { status: 400 }
      );
    }

    let beforeImage = (
      (formData.get("existingBeforeImage") as string | null) || ""
    ).trim();
    let afterImage = (
      (formData.get("existingAfterImage") as string | null) || ""
    ).trim();

    const beforeFile = formData.get("beforeFile");
    if (beforeFile instanceof File && beforeFile.size > 0) {
      beforeImage = await saveUploadedImage(beforeFile, "restorations");
    }

    const afterFile = formData.get("afterFile");
    if (afterFile instanceof File && afterFile.size > 0) {
      afterImage = await saveUploadedImage(afterFile, "restorations");
    }

    if (!beforeImage || !afterImage) {
      return NextResponse.json(
        { error: "Both BEFORE and AFTER photographs are required." },
        { status: 400 }
      );
    }

    const existingAdditionalRaw = (
      (formData.get("existingAdditionalImages") as string | null) || "[]"
    ).trim();
    let additionalImages: string[] = [];
    try {
      additionalImages = JSON.parse(existingAdditionalRaw) as string[];
    } catch {
      additionalImages = [];
    }

    const extraFiles = formData.getAll("additionalFiles");
    for (const f of extraFiles) {
      if (f instanceof File && f.size > 0) {
        additionalImages.push(await saveUploadedImage(f, "restorations"));
      }
    }

    const saved = await saveRestoration({
      id,
      title,
      watchType,
      originalCondition,
      repairWork,
      description,
      completionDate: completionDate || undefined,
      beforeImage,
      afterImage,
      additionalImages,
      published,
    });

    return NextResponse.json({ item: saved }, { status: id ? 200 : 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to save restoration project.";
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
    const items = await getAllRestorations();
    const existing = items.find((i) => i.id === body.id);
    if (!existing) {
      return NextResponse.json({ error: "Not found." }, { status: 404 });
    }
    const updated = await saveRestoration({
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
  const removed = await deleteRestoration(id);
  return NextResponse.json({ ok: removed });
}
