import { NextResponse } from "next/server";
import { z } from "zod";
import { handleApiError } from "@/lib/http/api-response";
import { requestForgotPasswordOtp } from "@/lib/services/auth.service";

const forgotSchema = z.object({
  email: z.string().trim().email("Địa chỉ email không hợp lệ."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = forgotSchema.parse(body);
    const result = await requestForgotPasswordOtp(payload);

    return NextResponse.json({
      ok: true,
      message: `Đã gửi mã OTP đặt lại mật khẩu tới ${result.email}.`,
      data: result,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
