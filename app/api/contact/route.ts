import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company } = body;

    if (!name || !email || !company) {
      return NextResponse.json(
        { message: "Name, email and company are required." },
        { status: 400 }
      );
    }

    // Assignment/demo API: replace this with a database or CRM integration.
    console.log("Enterprise enquiry:", {
      name,
      email,
      company,
      message: body.message ?? "",
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }
}
