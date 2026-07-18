import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { message: "Interview API route placeholder." },
    { status: 501 }
  );
}
