import { NextResponse } from "next/server";
import { testimonials } from "@/lib/constants";

export async function GET() {
  return NextResponse.json(testimonials);
}
