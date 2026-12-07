import { NextResponse } from "next/server";
import { z } from "zod";
import { handleApiError } from "@/lib/http/api-response";
import { resetPasswordWithOtp } from "@/lib/services/auth.service";

const resetSchema = z.object({
  email: z.string().trim().email("Địa chỉ email không hợp lệ."),
  otpCode: z
    .string()
    .trim()
    .min(4, "Vui lòng nhập đầy đủ mã OTP.")
    .max(16, "Mã OTP không hợp lệ."),
  newPassword: z
    .string()
    .min(6, "Mật khẩu mới cần tối thiểu 6 ký tự.")
    .max(128, "Mật khẩu mới quá dài."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = resetSchema.parse(body);
    const result = await resetPasswordWithOtp(payload);

    return NextResponse.json({
      ok: true,
      message:
        "Đặt lại mật khẩu thành công. Bạn có thể đăng nhập bằng mật khẩu mới.",
      data: result,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
