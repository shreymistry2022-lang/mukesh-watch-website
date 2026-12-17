import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getEnquiries,
  getShopSettings,
  saveShopSettings,
} from "@/lib/store";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const [settings, enquiries] = await Promise.all([
    getShopSettings(),
    getEnquiries(),
  ]);
  return NextResponse.json({ settings, enquiries });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as {
      openingHours?: string;
      googleReviewsUrl?: string;
    };
    const updated = await saveShopSettings(body);
    return NextResponse.json({ settings: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update settings." },
      { status: 400 }
    );
  }
}
