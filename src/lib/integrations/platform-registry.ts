import { PLATFORMS, PlatformItem } from "@/data/deepsi-content";

export type IntegrationProtocol = "oauth2" | "telegram-bot";

export interface PlatformIntegrationSpec extends PlatformItem {
  protocol: IntegrationProtocol;
  scopes: string[];
  permissionsSummary: string;
  authorizeUrl?: string;
  tokenUrl?: string;
  envClientIdKey?: string;
  envClientSecretKey?: string;
  supportsCustomToken?: boolean;
}

const REGISTRY: Record<
  string,
  Omit<PlatformIntegrationSpec, keyof PlatformItem>
> = {
  facebook: {
    protocol: "oauth2",
    scopes: ["pages_show_list", "pages_manage_posts", "pages_messaging"],
    permissionsSummary:
      "Đọc & trả lời tin nhắn Fanpage, lên lịch đăng bài và đồng bộ bình luận.",
    authorizeUrl: "https://www.facebook.com/v21.0/dialog/oauth",
    tokenUrl: "https://graph.facebook.com/v21.0/oauth/access_token",
    envClientIdKey: "INTEGRATION_FACEBOOK_CLIENT_ID",
    envClientSecretKey: "INTEGRATION_FACEBOOK_CLIENT_SECRET",
  },
  tiktok: {
    protocol: "oauth2",
    scopes: ["user.info.basic", "video.list", "video.publish"],
    permissionsSummary:
      "Đồng bộ dữ liệu video, bắt trend kênh và gắn sản phẩm TikTok Shop.",
    authorizeUrl: "https://www.tiktok.com/v2/auth/authorize/",
    tokenUrl: "https://open.tiktokapis.com/v2/oauth/token/",
    envClientIdKey: "INTEGRATION_TIKTOK_CLIENT_ID",
    envClientSecretKey: "INTEGRATION_TIKTOK_CLIENT_SECRET",
  },
  instagram: {
    protocol: "oauth2",
    scopes: [
      "instagram_basic",
      "instagram_content_publish",
      "instagram_manage_messages",
    ],
    permissionsSummary:
      "Lên lịch Reels/bài viết và phản hồi tin nhắn DM khách hàng tự động.",
    authorizeUrl: "https://www.facebook.com/v21.0/dialog/oauth",
    tokenUrl: "https://graph.facebook.com/v21.0/oauth/access_token",
    envClientIdKey: "INTEGRATION_INSTAGRAM_CLIENT_ID",
    envClientSecretKey: "INTEGRATION_INSTAGRAM_CLIENT_SECRET",
  },
  threads: {
    protocol: "oauth2",
    scopes: ["threads_basic", "threads_content_publish", "threads_manage_replies"],
    permissionsSummary:
      "Đăng chuỗi bài viết ngắn và tương tác tự động dưới bình luận.",
    authorizeUrl: "https://threads.net/oauth/authorize",
    tokenUrl: "https://graph.threads.net/oauth/access_token",
    envClientIdKey: "INTEGRATION_THREADS_CLIENT_ID",
    envClientSecretKey: "INTEGRATION_THREADS_CLIENT_SECRET",
  },
  youtube: {
    protocol: "oauth2",
    scopes: ["https://www.googleapis.com/auth/youtube.force-ssl"],
    permissionsSummary:
      "Đọc danh sách video, cập nhật mô tả SEO & ghim link Affiliate.",
    authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenUrl: "https://oauth2.googleapis.com/token",
    envClientIdKey: "INTEGRATION_GOOGLE_CLIENT_ID",
    envClientSecretKey: "INTEGRATION_GOOGLE_CLIENT_SECRET",
  },
  shopee: {
    protocol: "oauth2",
    scopes: ["order.read", "chat.send", "product.read"],
    permissionsSummary:
      "Đồng bộ đơn hàng sàn, trả lời chat shop và bóc tách phí đối soát.",
    authorizeUrl: "https://partner.shopeemobile.com/api/v2/shop/auth_partner",
    tokenUrl: "https://partner.shopeemobile.com/api/v2/auth/token/get",
    envClientIdKey: "INTEGRATION_SHOPEE_PARTNER_ID",
    envClientSecretKey: "INTEGRATION_SHOPEE_PARTNER_KEY",
    supportsCustomToken: true,
  },
  shopify: {
    protocol: "oauth2",
    scopes: ["read_orders", "read_products", "write_inventory"],
    permissionsSummary:
      "Đồng bộ tồn kho, theo dõi đơn hàng mới và cập nhật trạng thái giao.",
    envClientIdKey: "INTEGRATION_SHOPIFY_CLIENT_ID",
    envClientSecretKey: "INTEGRATION_SHOPIFY_CLIENT_SECRET",
    supportsCustomToken: true,
  },
  telegram: {
    protocol: "telegram-bot",
    scopes: ["bot:messages", "bot:webhook", "group:notifications"],
    permissionsSummary:
      "Kết nối 1-Click qua Bot Telegram (deep-link t.me) để báo đơn, điều phối nhóm nội bộ và trả lời khách 24/7.",
    envClientIdKey: "TELEGRAM_BOT_USERNAME",
    envClientSecretKey: "TELEGRAM_BOT_TOKEN",
    supportsCustomToken: true,
  },
  zalo: {
    protocol: "oauth2",
    scopes: ["oa.message", "oa.order", "oa.profile"],
    permissionsSummary:
      "Gửi tin xác nhận đơn hàng, chăm sóc khách cũ và đồng bộ Zalo OA.",
    authorizeUrl: "https://oauth.zaloapp.com/v4/oa/permission",
    tokenUrl: "https://oauth.zaloapp.com/v4/oa/access_token",
    envClientIdKey: "INTEGRATION_ZALO_APP_ID",
    envClientSecretKey: "INTEGRATION_ZALO_APP_SECRET",
    supportsCustomToken: true,
  },
  messenger: {
    protocol: "oauth2",
    scopes: ["pages_messaging", "pages_show_list"],
    permissionsSummary:
      "Tư vấn sản phẩm tự động trên Messenger và bàn giao cho nhân sự khi cần.",
    authorizeUrl: "https://www.facebook.com/v21.0/dialog/oauth",
    tokenUrl: "https://graph.facebook.com/v21.0/oauth/access_token",
    envClientIdKey: "INTEGRATION_FACEBOOK_CLIENT_ID",
    envClientSecretKey: "INTEGRATION_FACEBOOK_CLIENT_SECRET",
  },
  "google-sheets": {
    protocol: "oauth2",
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    permissionsSummary:
      "Ghi sổ thu chi kế toán, đồng bộ lead bán hàng và tồn kho theo thời gian thực.",
    authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenUrl: "https://oauth2.googleapis.com/token",
    envClientIdKey: "INTEGRATION_GOOGLE_CLIENT_ID",
    envClientSecretKey: "INTEGRATION_GOOGLE_CLIENT_SECRET",
  },
  notion: {
    protocol: "oauth2",
    scopes: ["read_content", "update_content", "insert_content"],
    permissionsSummary:
      "Đọc tài liệu SOP doanh nghiệp và đồng bộ ghi chú phòng ban vào kho kỹ năng.",
    authorizeUrl: "https://api.notion.com/v1/oauth/authorize",
    tokenUrl: "https://api.notion.com/v1/oauth/token",
    envClientIdKey: "INTEGRATION_NOTION_CLIENT_ID",
    envClientSecretKey: "INTEGRATION_NOTION_CLIENT_SECRET",
    supportsCustomToken: true,
  },
  slack: {
    protocol: "oauth2",
    scopes: ["channels:read", "chat:write"],
    permissionsSummary:
      "Gửi báo cáo cuối ngày theo từng phòng ban AI vào kênh Slack nội bộ.",
    authorizeUrl: "https://slack.com/oauth/v2/authorize",
    tokenUrl: "https://slack.com/api/oauth.v2.access",
    envClientIdKey: "INTEGRATION_SLACK_CLIENT_ID",
    envClientSecretKey: "INTEGRATION_SLACK_CLIENT_SECRET",
  },
};

export function getPlatformSpec(slug: string): PlatformIntegrationSpec | null {
  const base = PLATFORMS.find((p) => p.slug === slug);
  if (!base) return null;
  const spec = REGISTRY[slug];
  if (!spec) return null;
  return { ...base, ...spec };
}

export function listPlatformSpecs(): Array<
  PlatformIntegrationSpec & { liveOAuthConfigured: boolean }
> {
  return PLATFORMS.map((base) => {
    const spec = REGISTRY[base.slug];
    const clientId = spec?.envClientIdKey
      ? process.env[spec.envClientIdKey]?.trim()
      : "";
    const clientSecret = spec?.envClientSecretKey
      ? process.env[spec.envClientSecretKey]?.trim()
      : "";

    return {
      ...base,
      ...spec,
      liveOAuthConfigured: Boolean(clientId && clientSecret),
    };
  });
}

export function getPlatformOAuthCredentials(slug: string): {
  clientId: string;
  clientSecret: string;
} | null {
  const spec = getPlatformSpec(slug);
  if (!spec?.envClientIdKey || !spec?.envClientSecretKey) return null;
  const clientId = process.env[spec.envClientIdKey]?.trim();
  const clientSecret = process.env[spec.envClientSecretKey]?.trim();
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret };
}
