import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const EMAIL_PATH = path.join(process.cwd(), "data", "emails.json");

async function ensureFile() {
  try {
    await fs.access(EMAIL_PATH);
  } catch {
    await fs.writeFile(EMAIL_PATH, JSON.stringify([]));
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  const email: string | undefined = body.email;

  if (!email || typeof email !== "string" || !email.includes("@")) {
    return NextResponse.json({ error: "Valid email required" }, { status: 400 });
  }

  await ensureFile();
  const content = await fs.readFile(EMAIL_PATH, "utf8");
  const parsed: string[] = JSON.parse(content || "[]");

  if (!parsed.includes(email)) {
    parsed.push(email);
    await fs.writeFile(EMAIL_PATH, JSON.stringify(parsed, null, 2));
  }

  return NextResponse.json({ ok: true });
}
