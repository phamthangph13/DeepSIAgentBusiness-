import { NextResponse } from "next/server";
import { z } from "zod";
import { handleApiError } from "@/lib/http/api-response";
import { resendOtpCode } from "@/lib/services/auth.service";

const resendSchema = z.object({
  email: z.string().trim().email("Địa chỉ email không hợp lệ."),
  purpose: z.enum(["register", "reset-password"]),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = resendSchema.parse(body);
    const result = await resendOtpCode(payload);

    return NextResponse.json({
      ok: true,
      message: `Đã gửi lại mã OTP mới tới ${result.email}.`,
      data: result,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
