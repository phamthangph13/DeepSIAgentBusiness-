import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { AuthServiceError } from "@/lib/services/auth.service";

export function handleApiError(error: unknown) {
  if (error instanceof ZodError) {
    const firstIssue = error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: firstIssue?.message || "Dữ liệu gửi lên chưa hợp lệ.",
      },
      { status: 400 }
    );
  }

  if (error instanceof AuthServiceError) {
    return NextResponse.json(
      {
        ok: false,
        code: error.code,
        message: error.message,
      },
      { status: error.status }
    );
  }

  console.error("[DeepSI Auth API Error]", error);
  return NextResponse.json(
    {
      ok: false,
      code: "INTERNAL_ERROR",
      message: "Hệ thống đang bận, vui lòng thử lại sau.",
    },
    { status: 500 }
  );
}
