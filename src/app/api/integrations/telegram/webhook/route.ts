import { NextResponse } from "next/server";
import { linkTelegramFromWebhook } from "@/lib/services/integration.service";

export async function POST(request: Request) {
  try {
    const secretHeader = request.headers.get("x-telegram-bot-api-secret-token");
    const expectedSecret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
    if (expectedSecret && secretHeader !== expectedSecret) {
      return NextResponse.json({ ok: false }, { status: 403 });
    }

    const update = await request.json().catch(() => null);
    const text: string | undefined = update?.message?.text;
    const chatId = update?.message?.chat?.id;
    const username: string | undefined = update?.message?.from?.username;
    const firstName: string | undefined = update?.message?.from?.first_name;

    if (text && chatId && text.startsWith("/start ")) {
      const token = text.replace("/start ", "").trim();
      if (token) {
        const linked = await linkTelegramFromWebhook({
          token,
          chatId: String(chatId),
          username,
          firstName,
        });

        const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
        if (linked && botToken) {
          await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: chatId,
              text: "DeepSI đã kết nối Telegram thành công! Bạn có thể quay lại Trạm Chat AI để điều phối công việc.",
            }),
          }).catch(() => null);
        }
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
