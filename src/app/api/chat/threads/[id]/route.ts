import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { handleApiError } from "@/lib/http/api-response";
import { deleteUserThread } from "@/lib/services/chat.service";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json(
        { ok: false, code: "UNAUTHORIZED", message: "Vui lòng đăng nhập." },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const deleted = await deleteUserThread({
      userEmail: session.user.email,
      threadId: id,
    });

    return NextResponse.json({ ok: true, data: { deleted } });
  } catch (error) {
    return handleApiError(error);
  }
}
