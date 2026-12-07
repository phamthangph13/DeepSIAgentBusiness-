import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { handleApiError } from "@/lib/http/api-response";
import { createTelegramDeepLink } from "@/lib/services/integration.service";
import { ensureUserWorkspace } from "@/lib/services/workspace.service";

export async function POST() {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json(
        { ok: false, code: "UNAUTHORIZED", message: "Vui lòng đăng nhập." },
        { status: 401 }
      );
    }

    const workspace = await ensureUserWorkspace({
      userEmail: session.user.email,
      userName: session.user.name ?? undefined,
    });

    const result = await createTelegramDeepLink({
      workspaceId: workspace.id,
      userEmail: session.user.email,
    });

    return NextResponse.json({ ok: true, data: result });
  } catch (error) {
    return handleApiError(error);
  }
}
