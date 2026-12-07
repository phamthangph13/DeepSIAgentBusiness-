import crypto from "node:crypto";
import { connectToDatabase } from "@/lib/db/mongodb";
import {
  ChannelAuthMode,
  ChannelConnectionModel,
} from "@/lib/db/models/channel-connection.model";
import { TelegramLinkTokenModel } from "@/lib/db/models/telegram-link.model";
import {
  getPlatformSpec,
  listPlatformSpecs,
  PlatformIntegrationSpec,
} from "@/lib/integrations/platform-registry";
import { encryptSecret } from "@/lib/security/encryption";
import { AuthServiceError } from "@/lib/services/auth.service";

export interface SerializedChannelState {
  slug: string;
  name: string;
  icon: string;
  group: PlatformIntegrationSpec["group"];
  syncAction: string;
  protocol: PlatformIntegrationSpec["protocol"];
  scopes: string[];
  permissionsSummary: string;
  supportsCustomToken: boolean;
  liveOAuthConfigured: boolean;
  connected: boolean;
  accountLabel: string | null;
  authMode: ChannelAuthMode | null;
  connectedAt: string | null;
}

export async function listWorkspaceChannelStates(
  workspaceId: string
): Promise<SerializedChannelState[]> {
  await connectToDatabase();
  const saved = await ChannelConnectionModel.find({
    workspaceId,
    status: "connected",
  }).lean();

  const savedBySlug = new Map(saved.map((item) => [item.platformSlug, item]));
  const specs = listPlatformSpecs();

  return specs.map((spec) => {
    const conn = savedBySlug.get(spec.slug);
    return {
      slug: spec.slug,
      name: spec.name,
      icon: spec.icon,
      group: spec.group,
      syncAction: spec.syncAction,
      protocol: spec.protocol,
      scopes: spec.scopes,
      permissionsSummary: spec.permissionsSummary,
      supportsCustomToken: Boolean(spec.supportsCustomToken),
      liveOAuthConfigured: spec.liveOAuthConfigured,
      connected: Boolean(conn),
      accountLabel: conn?.accountLabel ?? null,
      authMode: conn?.authMode ?? null,
      connectedAt: conn?.connectedAt
        ? new Date(conn.connectedAt).toISOString()
        : null,
    };
  });
}

export async function connectWorkspaceChannel({
  workspaceId,
  userEmail,
  platformSlug,
  accountLabel,
  accessToken,
  refreshToken,
  externalAccountId,
  authMode,
}: {
  workspaceId: string;
  userEmail: string;
  platformSlug: string;
  accountLabel?: string;
  accessToken?: string;
  refreshToken?: string;
  externalAccountId?: string;
  authMode: ChannelAuthMode;
}): Promise<SerializedChannelState[]> {
  const spec = getPlatformSpec(platformSlug);
  if (!spec) {
    throw new AuthServiceError(
      "Nền tảng bạn chọn chưa được hỗ trợ.",
      404,
      "PLATFORM_NOT_FOUND"
    );
  }

  let resolvedLabel = accountLabel?.trim();
  let resolvedExternalId = externalAccountId?.trim() || null;

  if (platformSlug === "telegram" && authMode === "token" && accessToken) {
    const tgRes = await fetch(
      `https://api.telegram.org/bot${accessToken.trim()}/getMe`
    );
    const tgJson = await tgRes.json().catch(() => null);
    if (!tgRes.ok || !tgJson?.ok) {
      throw new AuthServiceError(
        "Telegram Bot Token không hợp lệ hoặc không thể xác thực với Telegram.",
        400,
        "INVALID_TELEGRAM_TOKEN"
      );
    }
    resolvedLabel = `@${tgJson.result.username}`;
    resolvedExternalId = String(tgJson.result.id);
  }

  await connectToDatabase();
  const normalizedEmail = userEmail.toLowerCase().trim();
  const now = new Date();

  await ChannelConnectionModel.findOneAndUpdate(
    { workspaceId, platformSlug: spec.slug },
    {
      $set: {
        workspaceId,
        userEmail: normalizedEmail,
        platformName: spec.name,
        accountLabel:
          resolvedLabel ||
          `${spec.name} (${normalizedEmail.split("@")[0]})`,
        externalAccountId: resolvedExternalId,
        authMode,
        encryptedAccessToken: accessToken ? encryptSecret(accessToken) : null,
        encryptedRefreshToken: refreshToken
          ? encryptSecret(refreshToken)
          : null,
        scopes: spec.scopes,
        status: "connected",
        connectedAt: now,
        lastSyncedAt: now,
      },
    },
    { upsert: true, new: true }
  );

  return listWorkspaceChannelStates(workspaceId);
}

export async function disconnectWorkspaceChannel({
  workspaceId,
  platformSlug,
}: {
  workspaceId: string;
  platformSlug: string;
}): Promise<SerializedChannelState[]> {
  await connectToDatabase();
  await ChannelConnectionModel.deleteOne({
    workspaceId,
    platformSlug: platformSlug.toLowerCase().trim(),
  });

  return listWorkspaceChannelStates(workspaceId);
}

export async function createTelegramDeepLink({
  workspaceId,
  userEmail,
}: {
  workspaceId: string;
  userEmail: string;
}): Promise<{ deepLinkUrl: string | null; botConfigured: boolean }> {
  const botUsername = process.env.TELEGRAM_BOT_USERNAME?.trim();
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!botUsername || !botToken) {
    return { deepLinkUrl: null, botConfigured: false };
  }

  await connectToDatabase();
  const token = crypto.randomBytes(12).toString("hex");
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

  await TelegramLinkTokenModel.create({
    token,
    userEmail: userEmail.toLowerCase().trim(),
    workspaceId,
    expiresAt,
  });

  return {
    deepLinkUrl: `https://t.me/${botUsername.replace(/^@/, "")}?start=${token}`,
    botConfigured: true,
  };
}

export async function linkTelegramFromWebhook({
  token,
  chatId,
  username,
  firstName,
}: {
  token: string;
  chatId: string;
  username?: string;
  firstName?: string;
}): Promise<boolean> {
  await connectToDatabase();
  const linkRecord = await TelegramLinkTokenModel.findOne({
    token: token.trim(),
    consumedAt: null,
  });

  if (!linkRecord || linkRecord.expiresAt.getTime() < Date.now()) {
    return false;
  }

  linkRecord.consumedAt = new Date();
  await linkRecord.save();

  const label = username ? `@${username}` : firstName || `Chat ${chatId}`;
  await connectWorkspaceChannel({
    workspaceId: linkRecord.workspaceId,
    userEmail: linkRecord.userEmail,
    platformSlug: "telegram",
    accountLabel: label,
    externalAccountId: chatId,
    authMode: "telegram-bot",
  });

  return true;
}
