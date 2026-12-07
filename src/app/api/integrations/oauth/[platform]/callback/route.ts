import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import {
  getPlatformOAuthCredentials,
  getPlatformSpec,
} from "@/lib/integrations/platform-registry";
import { connectWorkspaceChannel } from "@/lib/services/integration.service";
import { ensureUserWorkspace } from "@/lib/services/workspace.service";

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
  const creds = getPlatformOAuthCredentials(platform);
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");

  const cookieStore = await cookies();
  const expectedState = cookieStore.get(`deepsi_oauth_state_${platform}`)?.value;

  if (!spec || !creds || !spec.tokenUrl || !code || !state || state !== expectedState) {
    return NextResponse.redirect(
      new URL(`/dashboard?integration_error=${platform}`, request.url)
    );
  }

  const origin = process.env.APP_BASE_URL?.trim() || url.origin;
  const redirectUri = `${origin}/api/integrations/oauth/${spec.slug}/callback`;

  try {
    const tokenRes = await fetch(spec.tokenUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: new URLSearchParams({
        client_id: creds.clientId,
        client_secret: creds.clientSecret,
        code,
        grant_type: "authorization_code",
        redirect_uri: redirectUri,
      }),
    });

    const tokenJson = await tokenRes.json().catch(() => null);
    const accessToken = tokenJson?.access_token as string | undefined;
    const refreshToken = tokenJson?.refresh_token as string | undefined;

    if (!tokenRes.ok || !accessToken) {
      return NextResponse.redirect(
        new URL(`/dashboard?integration_error=${spec.slug}`, request.url)
      );
    }

    const workspace = await ensureUserWorkspace({
      userEmail: session.user.email,
      userName: session.user.name ?? undefined,
    });

    await connectWorkspaceChannel({
      workspaceId: workspace.id,
      userEmail: session.user.email,
      platformSlug: spec.slug,
      accessToken,
      refreshToken,
      authMode: "oauth2",
    });

    const response = NextResponse.redirect(
      new URL(`/dashboard?connected=${spec.slug}`, request.url)
    );
    response.cookies.delete(`deepsi_oauth_state_${platform}`);
    return response;
  } catch {
    return NextResponse.redirect(
      new URL(`/dashboard?integration_error=${spec.slug}`, request.url)
    );
  }
}
