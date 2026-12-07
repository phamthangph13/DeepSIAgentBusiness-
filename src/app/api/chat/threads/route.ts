import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { handleApiError } from "@/lib/http/api-response";
import {
  createUserThread,
  listUserThreads,
} from "@/lib/services/chat.service";

const createThreadSchema = z.object({
  departmentId: z.string().trim().min(1).default("orchestrator"),
  title: z.string().trim().max(140).optional(),
});

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json(
        { ok: false, code: "UNAUTHORIZED", message: "Vui lòng đăng nhập." },
        { status: 401 }
      );
    }

    const threads = await listUserThreads(session.user.email);
    return NextResponse.json({ ok: true, data: threads });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json(
        { ok: false, code: "UNAUTHORIZED", message: "Vui lòng đăng nhập." },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const payload = createThreadSchema.parse(body);
    const thread = await createUserThread({
      userEmail: session.user.email,
      departmentId: payload.departmentId,
      title: payload.title,
    });

    return NextResponse.json({ ok: true, data: thread }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
