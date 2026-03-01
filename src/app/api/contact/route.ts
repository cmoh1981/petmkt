import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

interface ContactPayload {
  name: string;
  phone: string;
  email?: string;
  bizName: string;
  bizType: string;
  location?: string;
  budget?: string;
  message?: string;
}

const REQUIRED: (keyof ContactPayload)[] = ["name", "phone", "bizName", "bizType"];

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;

    for (const field of REQUIRED) {
      if (!body[field] || String(body[field]).trim() === "") {
        return NextResponse.json(
          { ok: false, error: `${field} 항목은 필수입니다.` },
          { status: 400 },
        );
      }
    }

    if (body.phone && !/^[\d\-+() ]{8,20}$/.test(body.phone)) {
      return NextResponse.json(
        { ok: false, error: "올바른 연락처 형식이 아닙니다." },
        { status: 400 },
      );
    }

    if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return NextResponse.json(
        { ok: false, error: "올바른 이메일 형식이 아닙니다." },
        { status: 400 },
      );
    }

    const entry = {
      id: crypto.randomUUID(),
      ...body,
      createdAt: new Date().toISOString(),
      ip: req.headers.get("x-forwarded-for") ?? "unknown",
    };

    const dataDir = path.join(process.cwd(), "data");
    await fs.mkdir(dataDir, { recursive: true });

    const filePath = path.join(dataDir, "inquiries.jsonl");
    await fs.appendFile(filePath, JSON.stringify(entry) + "\n", "utf-8");

    // TODO: Replace with real email (nodemailer / resend) when SMTP is configured
    if (process.env.NOTIFY_EMAIL) {
      console.log(`[Contact] New inquiry from ${body.name} (${body.bizName}) - ${body.phone}`);
    }

    return NextResponse.json({ ok: true, id: entry.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요." },
      { status: 500 },
    );
  }
}
