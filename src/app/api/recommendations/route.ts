import { NextResponse } from "next/server";
import { recommendSupplements } from "@/lib/recommendations";
import { AnswerMap } from "@/lib/types";

export async function POST(request: Request) {
  const body = await request.json();
  const answers: AnswerMap = body.answers || {};

  if (!answers || typeof answers !== "object") {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const recommendations = recommendSupplements(answers);

  return NextResponse.json({ recommendations });
}
