import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { handleApiError } from "@/lib/http/api-response";
import { sendChatMessage } from "@/lib/services/chat.service";

const sendMessageSchema = z.object({
  threadId: z.string().trim().nullable().optional(),
  departmentId: z.string().trim().min(1).default("orchestrator"),
  prompt: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập yêu cầu cho AI Agent.")
    .max(4000, "Nội dung quá dài."),
  skillId: z.string().trim().nullable().optional(),
  platforms: z.array(z.string().trim()).default([]),
});

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json(
        { ok: false, code: "UNAUTHORIZED", message: "Vui lòng đăng nhập." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const payload = sendMessageSchema.parse(body);

    const thread = await sendChatMessage({
      userEmail: session.user.email,
      userName: session.user.name || session.user.email.split("@")[0],
      threadId: payload.threadId,
      departmentId: payload.departmentId,
      prompt: payload.prompt,
      skillId: payload.skillId,
      platforms: payload.platforms,
    });

    return NextResponse.json({ ok: true, data: thread });
  } catch (error) {
    return handleApiError(error);
  }
}
