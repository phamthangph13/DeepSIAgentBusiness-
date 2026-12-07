import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { handleApiError } from "@/lib/http/api-response";
import {
  ensureUserWorkspace,
  inviteWorkspaceMember,
  removeWorkspaceMember,
} from "@/lib/services/workspace.service";

const inviteSchema = z.object({
  email: z.string().trim().email("Địa chỉ email thành viên không hợp lệ."),
  role: z.enum(["admin", "member"]).default("member"),
});

const removeSchema = z.object({
  email: z.string().trim().email("Địa chỉ email không hợp lệ."),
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

    const workspace = await ensureUserWorkspace({
      userEmail: session.user.email,
      userName: session.user.name ?? undefined,
    });
    return NextResponse.json({ ok: true, data: workspace });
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

    const body = await request.json();
    const payload = inviteSchema.parse(body);

    const workspace = await ensureUserWorkspace({
      userEmail: session.user.email,
      userName: session.user.name ?? undefined,
    });

    const updated = await inviteWorkspaceMember({
      actorEmail: session.user.email,
      workspaceId: workspace.id,
      memberEmail: payload.email,
      role: payload.role,
    });

    return NextResponse.json({
      ok: true,
      message: `Đã mời ${payload.email} vào Workspace.`,
      data: updated,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json(
        { ok: false, code: "UNAUTHORIZED", message: "Vui lòng đăng nhập." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const payload = removeSchema.parse(body);

    const workspace = await ensureUserWorkspace({
      userEmail: session.user.email,
      userName: session.user.name ?? undefined,
    });

    const updated = await removeWorkspaceMember({
      actorEmail: session.user.email,
      workspaceId: workspace.id,
      memberEmail: payload.email,
    });

    return NextResponse.json({
      ok: true,
      message: `Đã gỡ ${payload.email} khỏi Workspace.`,
      data: updated,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
