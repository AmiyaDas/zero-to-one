import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { message: "Validation API route placeholder." },
    { status: 501 }
  );
}
