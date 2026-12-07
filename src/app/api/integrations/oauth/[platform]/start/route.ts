import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import {
  getPlatformOAuthCredentials,
  getPlatformSpec,
} from "@/lib/integrations/platform-registry";

export async function GET(
  request: Request,
  context: { params: Promise<{ platform: string }> }
) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  const { platform } = await context.params;
  const spec = getPlatformSpec(platform);
  if (!spec) {
    return NextResponse.redirect(
      new URL("/dashboard?integration_error=unsupported", request.url)
    );
  }

  const creds = getPlatformOAuthCredentials(platform);
  const origin = process.env.APP_BASE_URL?.trim() || new URL(request.url).origin;

  // Telegram 1-Click Deep Link Bot flow when TELEGRAM_BOT_USERNAME is configured
  if (spec.protocol === "telegram-bot" && creds) {
    const token = crypto.randomBytes(12).toString("hex");
    return NextResponse.redirect(
      `https://t.me/${creds.clientId.replace(/^@/, "")}?start=${token}`
    );
  }

  if (!creds || !spec.authorizeUrl) {
    return NextResponse.redirect(
      new URL(`/dashboard?connect=${spec.slug}`, request.url)
    );
  }

  const state = crypto.randomBytes(16).toString("hex");
  const redirectUri = `${origin}/api/integrations/oauth/${spec.slug}/callback`;

  const authUrl = new URL(spec.authorizeUrl);
  authUrl.searchParams.set("client_id", creds.clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", spec.scopes.join(" "));
  authUrl.searchParams.set("state", state);

  if (spec.slug === "youtube" || spec.slug === "google-sheets") {
    authUrl.searchParams.set("access_type", "offline");
    authUrl.searchParams.set("prompt", "consent");
  }

  const response = NextResponse.redirect(authUrl.toString());
  response.cookies.set(`deepsi_oauth_state_${spec.slug}`, state, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 600,
    path: "/",
  });
  return response;
}
