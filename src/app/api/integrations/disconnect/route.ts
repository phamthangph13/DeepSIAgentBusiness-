import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { handleApiError } from "@/lib/http/api-response";
import { disconnectWorkspaceChannel } from "@/lib/services/integration.service";
import { ensureUserWorkspace } from "@/lib/services/workspace.service";

const disconnectSchema = z.object({
  platformSlug: z.string().trim().min(1),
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
    const payload = disconnectSchema.parse(body);

    const workspace = await ensureUserWorkspace({
      userEmail: session.user.email,
      userName: session.user.name ?? undefined,
    });

    const state = await disconnectWorkspaceChannel({
      workspaceId: workspace.id,
      platformSlug: payload.platformSlug,
    });

    return NextResponse.json({
      ok: true,
      message: "Đã ngắt kết nối kênh.",
      data: state,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
