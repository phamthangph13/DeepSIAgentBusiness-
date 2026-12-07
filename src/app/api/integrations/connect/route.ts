import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { handleApiError } from "@/lib/http/api-response";
import { connectWorkspaceChannel } from "@/lib/services/integration.service";
import { ensureUserWorkspace } from "@/lib/services/workspace.service";

const connectSchema = z.object({
  platformSlug: z.string().trim().min(1),
  accountLabel: z.string().trim().max(120).optional(),
  accessToken: z.string().trim().max(500).optional(),
  authMode: z
    .enum(["oauth2", "telegram-bot", "token", "sandbox"])
    .default("sandbox"),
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
    const payload = connectSchema.parse(body);

    const workspace = await ensureUserWorkspace({
      userEmail: session.user.email,
      userName: session.user.name ?? undefined,
    });

    const state = await connectWorkspaceChannel({
      workspaceId: workspace.id,
      userEmail: session.user.email,
      platformSlug: payload.platformSlug,
      accountLabel: payload.accountLabel,
      accessToken: payload.accessToken,
      authMode: payload.authMode,
    });

    return NextResponse.json({
      ok: true,
      message: "Kết nối kênh thành công.",
      data: state,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
