import { NextResponse } from "next/server";
import { z } from "zod";
import { handleApiError } from "@/lib/http/api-response";
import { verifyRegistrationOtp } from "@/lib/services/auth.service";

const verifySchema = z.object({
  email: z.string().trim().email("Địa chỉ email không hợp lệ."),
  otpCode: z
    .string()
    .trim()
    .min(4, "Vui lòng nhập đầy đủ mã OTP.")
    .max(16, "Mã OTP không hợp lệ."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = verifySchema.parse(body);
    const result = await verifyRegistrationOtp(payload);

    return NextResponse.json({
      ok: true,
      message: "Xác thực OTP thành công. Tài khoản đã được kích hoạt.",
      data: result,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
