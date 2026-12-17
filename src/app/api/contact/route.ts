import { NextResponse } from "next/server";
import { saveEnquiry } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      phone?: string;
      watchType?: string;
      problemDescription?: string;
    };

    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();
    const watchType = (body.watchType || "").trim();
    const problemDescription = (body.problemDescription || "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }
    if (!/^[+\d\s()-]{7,20}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }
    if (!watchType) {
      return NextResponse.json(
        { error: "Please select or enter your watch type." },
        { status: 400 }
      );
    }
    if (problemDescription.length < 5) {
      return NextResponse.json(
        { error: "Please briefly describe the watch issue." },
        { status: 400 }
      );
    }

    const saved = await saveEnquiry({
      name,
      phone,
      watchType,
      problemDescription,
    });

    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit your enquiry right now. Please use WhatsApp or call us directly." },
      { status: 500 }
    );
  }
}
