import { NextResponse } from "next/server";
import { z } from "zod";
import { handleApiError } from "@/lib/http/api-response";
import { registerUserWithOtp } from "@/lib/services/auth.service";

const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Tên cá nhân hoặc hệ thống cần tối thiểu 2 ký tự.")
    .max(120, "Tên không được vượt quá 120 ký tự."),
  email: z.string().trim().email("Địa chỉ email không hợp lệ."),
  password: z
    .string()
    .min(6, "Mật khẩu cần tối thiểu 6 ký tự.")
    .max(128, "Mật khẩu quá dài."),
  acceptedPolicy: z.boolean(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = registerSchema.parse(body);
    const result = await registerUserWithOtp(payload);

    return NextResponse.json(
      {
        ok: true,
        message: `Đã gửi mã OTP gồm chữ và số tới ${result.email}.`,
        data: result,
      },
      { status: 201 }
    );
  } catch (error) {
    return handleApiError(error);
  }
}
