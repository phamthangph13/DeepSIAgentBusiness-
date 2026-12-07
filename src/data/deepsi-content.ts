export interface DepartmentAgent {
  id: string;
  code: string;
  group: "Tăng trưởng & Doanh thu" | "Vận hành & Kho quỹ" | "Quản trị & Mở rộng";
  name: string;
  roleTitle: string;
  sticker?: string;
  accentHex: string;
  summary: string;
  deliverables: string[];
  connectedTo: string[];
  metricLabel: string;
  metricValue: string;
}

export interface OpenSkillItem {
  id: string;
  name: string;
  department: string;
  category: "Miễn phí" | "Tùy biến sâu";
  forks: string;
  description: string;
  trigger: string;
  output: string;
}

export interface PlatformItem {
  slug: string;
  name: string;
  icon: string;
  group: "Social Media" | "Sàn TMĐT" | "CSKH & Nội bộ";
  syncAction: string;
}

export interface AudienceProfile {
  id: string;
  label: string;
  headline: string;
  painSolved: string;
  recommendedStack: string[];
}

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    id: "sme",
    label: "Doanh nghiệp tinh gọn",
    headline:
      "Vận hành đồng bộ từ Marketing, Sales, Kho vận đến Kế toán và Pháp chế.",
    painSolved:
      "Mỗi đơn hàng, hợp đồng hay chiến dịch tự động đi qua đầy đủ các khâu chuyên môn trên cùng một trục dữ liệu, không phình quỹ lương.",
    recommendedStack: [
      "Sales & CSKH",
      "Kế toán & Pháp chế",
      "Kho vận & BI",
    ],
  },
  {
    id: "household",
    label: "Hộ kinh doanh & Shop",
    headline: "Bán đa sàn không sót tin nhắn, tồn kho và sổ thu chi khớp từng đơn.",
    painSolved:
      "Kết nối thẳng Shopee, TikTok Shop, Zalo OA. Tự động báo sắp hết hàng, chốt đơn đêm và đối soát tiền về cuối ngày.",
    recommendedStack: ["CSKH 24/7", "Kho vận & Đơn", "Kế toán Sổ quỹ"],
  },
  {
    id: "creator",
    label: "Affiliate, Blogger & Creator",
    headline: "Một người làm chủ cả studio nội dung, seeding và theo dõi hoa hồng.",
    painSolved:
      "Nghiên cứu trend, chuyển thể bài đa nền tảng từ Threads đến TikTok, gắn link tracking và tổng hợp doanh thu Affiliate tự động.",
    recommendedStack: ["Content Creator", "Marketing Trend", "Affiliate & Seeding"],
  },
  {
    id: "agency",
    label: "Agency & Team Dịch vụ",
    headline: "Nhân bản bộ phòng ban và kỹ năng riêng cho từng khách hàng.",
    painSolved:
      "Đóng gói giọng văn, hợp đồng mẫu, quy chuẩn báo cáo BI và luồng duyệt bài riêng cho từng brand trong vài phút.",
    recommendedStack: ["Custom Skill Studio", "Content Multi-Brand", "Phân tích BI"],
  },
];

export const DEPARTMENT_AGENTS: DepartmentAgent[] = [
  {
    id: "marketing",
    code: "DEPT-01",
    group: "Tăng trưởng & Doanh thu",
    name: "Marketing Agent",
    roleTitle: "Nghiên cứu thị trường & điều phối chiến dịch",
    sticker: "/stickers/marketing-agent.png",
    accentHex: "#C95B34",
    summary:
      "Theo dõi biến động từ khóa, phân tích đối thủ trên mạng xã hội và đề xuất lịch chạy chiến dịch bám sát ngân sách thực tế.",
    deliverables: [
      "Quét xu hướng ngành hàng mỗi sáng",
      "Chia ngân sách & cảnh báo chỉ số bất thường",
      "Đồng bộ báo cáo Google Ads và Meta Ads",
    ],
    connectedTo: ["Facebook", "TikTok", "Google Ads"],
    metricLabel: "Chu kỳ quét",
    metricValue: "15 phút / lần",
  },
  {
    id: "content",
    code: "DEPT-02",
    group: "Tăng trưởng & Doanh thu",
    name: "Content Creator Agent",
    roleTitle: "Sản xuất kịch bản & chuyển thể đa định dạng",
    sticker: "/stickers/content-agent.png",
    accentHex: "#3B7A75",
    summary:
      "Từ một ý tưởng thô, Agent tự bóc tách thành bài Facebook, thread ngắn, kịch bản video dọc và bài blog giữ đúng chất giọng thương hiệu.",
    deliverables: [
      "Viết bài chuẩn ngữ cảnh từng nền tảng",
      "Lên lịch đăng chéo & gắn thẻ UTM Affiliate",
      "Lưu kho giọng văn riêng theo từng dự án",
    ],
    connectedTo: ["Threads", "Instagram", "YouTube"],
    metricLabel: "Đầu ra chuẩn",
    metricValue: "12 định dạng",
  },
  {
    id: "sales",
    code: "DEPT-03",
    group: "Tăng trưởng & Doanh thu",
    name: "Sales Agent",
    roleTitle: "Bám sát phễu khách hàng & thúc đẩy chốt đơn",
    sticker: "/stickers/sales-agent.png",
    accentHex: "#C95B34",
    summary:
      "Phân loại mức độ quan tâm của khách ngay khi có tương tác, gợi ý báo giá phù hợp và nhắc lịch chăm sóc lại đúng thời điểm.",
    deliverables: [
      "Chấm điểm lead từ inbox & form",
      "Tạo báo giá nhanh theo bảng giá nội bộ",
      "Nhắc lịch follow-up trước khi mất khách",
    ],
    connectedTo: ["Messenger", "Zalo", "Shopify"],
    metricLabel: "Phản hồi lead",
    metricValue: "Dưới 8 giây",
  },
  {
    id: "cskh",
    code: "DEPT-04",
    group: "Tăng trưởng & Doanh thu",
    name: "Chăm sóc Khách hàng",
    roleTitle: "Trực chiến đa kênh & xử lý hậu mãi 24/7",
    sticker: "/stickers/cskh-agent.png",
    accentHex: "#3B7A75",
    summary:
      "Trả lời chính xác tồn kho, tình trạng vận đơn, chính sách đổi trả trên mọi kênh chat và chuyển ngay cho người thật khi gặp ca nhạy cảm.",
    deliverables: [
      "Gom tin nhắn Shopee, Zalo, Messenger về 1 luồng",
      "Tra cứu mã đơn và báo tiến độ giao hàng",
      "Tự động tổng hợp lý do khách hoàn hàng",
    ],
    connectedTo: ["Zalo", "Messenger", "Shopee"],
    metricLabel: "Trực tuyến",
    metricValue: "24/7 không ngắt",
  },
  {
    id: "accounting",
    code: "DEPT-05",
    group: "Vận hành & Kho quỹ",
    name: "Kế toán & Tài chính",
    roleTitle: "Đối soát dòng tiền, hóa đơn & chi phí sàn",
    sticker: "/stickers/accounting-agent.png",
    accentHex: "#C88E2E",
    summary:
      "Tự động gom doanh thu từ sàn TMĐT, bóc tách phí hoa hồng, ghi nhận chi phí vận hành và xuất sổ đối soát sang Google Sheets.",
    deliverables: [
      "Đối soát tiền về từ Shopee, TikTok Shop",
      "Phân loại chứng từ & nhắc hạn kê khai",
      "Báo cáo lãi lỗ tức thì theo ngày",
    ],
    connectedTo: ["Google Sheets", "Shopee", "Gmail"],
    metricLabel: "Độ khớp sổ",
    metricValue: "Đối soát tự động",
  },
  {
    id: "warehouse",
    code: "DEPT-06",
    group: "Vận hành & Kho quỹ",
    name: "Kho vận & Vận đơn",
    roleTitle: "Kiểm soát tồn kho đa sàn & hành trình giao hàng",
    sticker: "/stickers/paper-plane.png",
    accentHex: "#3B7A75",
    summary:
      "Cập nhật tồn kho tức thời khi có đơn mới, cảnh báo mã hàng sắp chạm ngưỡng an toàn và theo dõi các đơn hoàn hoặc kẹt giao.",
    deliverables: [
      "Đồng bộ tồn kho tránh bán lố giữa các sàn",
      "Cảnh báo đơn giao chậm quá 48 giờ",
      "Gợi ý số lượng nhập hàng theo tốc độ bán",
    ],
    connectedTo: ["Shopee", "Shopify", "Google Sheets"],
    metricLabel: "Cảnh báo kho",
    metricValue: "Theo thời gian thực",
  },
  {
    id: "affiliate",
    code: "DEPT-07",
    group: "Tăng trưởng & Doanh thu",
    name: "Affiliate & Seeding",
    roleTitle: "Điều phối link hoa hồng, KOC & tương tác tự nhiên",
    sticker: "/stickers/auto-24-7.png",
    accentHex: "#C95B34",
    summary:
      "Quản lý hàng trăm link chiến dịch Affiliate, kiểm tra tỷ lệ chuyển đổi theo từng bài đăng và hỗ trợ seeding đúng ngữ cảnh.",
    deliverables: [
      "Rút gọn & gắn mã theo dõi theo từng kênh",
      "Xếp hạng sản phẩm hoa hồng cao mỗi ngày",
      "Tổng hợp hoa hồng chờ duyệt & thực nhận",
    ],
    connectedTo: ["TikTok", "Threads", "Shopee"],
    metricLabel: "Theo dõi link",
    metricValue: "Không giới hạn",
  },
  {
    id: "hr",
    code: "DEPT-08",
    group: "Quản trị & Mở rộng",
    name: "Nhân sự (HR) & SOP",
    roleTitle: "Lọc hồ sơ, đào tạo nhân sự mới & chuẩn hóa quy trình",
    sticker: "/stickers/open-skill.png",
    accentHex: "#C88E2E",
    summary:
      "Tiếp nhận CV theo tiêu chí riêng, đặt lịch phỏng vấn, trả lời quy định nội bộ và hướng dẫn nhân sự mới từng bước làm việc.",
    deliverables: [
      "Sàng lọc CV & tóm tắt điểm mạnh ứng viên",
      "Hỏi đáp quy trình SOP nội bộ 24/7",
      "Theo dõi checklist onboarding tuần đầu",
    ],
    connectedTo: ["Notion", "Slack", "Gmail"],
    metricLabel: "Thời gian lọc",
    metricValue: "Giảm 80% thủ công",
  },
  {
    id: "legal",
    code: "DEPT-09",
    group: "Quản trị & Mở rộng",
    name: "Pháp chế & Hợp đồng",
    roleTitle: "Rà soát điều khoản, chính sách sàn & rủi ro văn bản",
    sticker: "/stickers/automation-gear.png",
    accentHex: "#3B7A75",
    summary:
      "Đối chiếu nhanh hợp đồng dịch vụ, phát hiện điều khoản bất lợi, kiểm tra nội dung quảng cáo tránh vi phạm chính sách nền tảng.",
    deliverables: [
      "Soát lỗi từ khóa nhạy cảm trước khi chạy ads",
      "Tạo nháp hợp đồng & phụ lục theo mẫu chuẩn",
      "Nhắc lịch gia hạn hợp đồng & giấy phép",
    ],
    connectedTo: ["Notion", "Gmail", "Google Sheets"],
    metricLabel: "Kiểm duyệt",
    metricValue: "Trước khi xuất bản",
  },
  {
    id: "bi",
    code: "DEPT-10",
    group: "Quản trị & Mở rộng",
    name: "Phân tích Dữ liệu (BI)",
    roleTitle: "Tổng hợp bức tranh điều hành & dự báo tăng trưởng",
    sticker: "/stickers/plug-and-run.png",
    accentHex: "#C95B34",
    summary:
      "Gom số liệu từ tất cả phòng ban thành một bản tin điều hành ngắn gọn mỗi sáng: kênh nào lãi, sản phẩm nào chững, chi phí nào đang đội.",
    deliverables: [
      "Báo cáo điều hành tổng hợp gửi qua Slack/Zalo",
      "Phát hiện nhóm khách quay lại mua cao nhất",
      "Mô phỏng kịch bản doanh thu & chi phí tháng tới",
    ],
    connectedTo: ["Google Sheets", "Slack", "Google Ads"],
    metricLabel: "Báo cáo sáng",
    metricValue: "08:00 hằng ngày",
  },
];

export const OPEN_SKILLS: OpenSkillItem[] = [
  {
    id: "skill-omni-inbox",
    name: "Gom Inbox & Chốt đơn Sàn",
    department: "Sales + CSKH",
    category: "Miễn phí",
    forks: "2.4k bản sao",
    description:
      "Đọc câu hỏi khách từ Shopee & Messenger, kiểm tra tồn kho và gửi link thanh toán kèm mã giảm giá.",
    trigger: "Khi có tin nhắn mới chứa ý định mua",
    output: "Phản hồi trong 5s + tạo nháp đơn",
  },
  {
    id: "skill-reconcile",
    name: "Đối soát Phí Sàn & Lãi ròng",
    department: "Kế toán",
    category: "Miễn phí",
    forks: "1.8k bản sao",
    description:
      "Tách riêng giá bán, phí sàn, phí ship, chi phí Affiliate và đẩy bảng tổng hợp về Google Sheets mỗi 22:00.",
    trigger: "Lịch cố định 22:00 hằng ngày",
    output: "Sheet lãi ròng + cảnh báo đơn âm",
  },
  {
    id: "skill-content-repurpose",
    name: "Biến 1 Video thành 6 Bài Đa Kênh",
    department: "Content Creator",
    category: "Tùy biến sâu",
    forks: "3.1k bản sao",
    description:
      "Bóc nội dung video TikTok/YouTube, viết lại thành bài Facebook, chuỗi Threads và bản tin cho Blogger.",
    trigger: "Dán link video hoặc bản ghi âm",
    output: "6 bản thảo sẵn lịch đăng + link Affiliate",
  },
  {
    id: "skill-agency-clone",
    name: "Nhân bản Brand Voice Khách hàng",
    department: "Marketing + Agency",
    category: "Tùy biến sâu",
    forks: "960 bản sao",
    description:
      "Nạp 5 bài viết mẫu và bảng thuật ngữ cấm kỵ để khóa chặt phong cách viết riêng cho từng nhãn hàng.",
    trigger: "Tạo workspace khách hàng mới",
    output: "Bộ lọc văn phong + quy trình duyệt",
  },
];

export const PLATFORMS: PlatformItem[] = [
  {
    slug: "facebook",
    name: "Facebook",
    icon: "/assets/icons/facebook.svg",
    group: "Social Media",
    syncAction: "Đăng bài, đọc comment & inbox Fanpage",
  },
  {
    slug: "tiktok",
    name: "TikTok",
    icon: "/assets/icons/tiktok.svg",
    group: "Social Media",
    syncAction: "Bắt trend, gắn giỏ hàng & theo dõi video",
  },
  {
    slug: "instagram",
    name: "Instagram",
    icon: "/assets/icons/instagram.svg",
    group: "Social Media",
    syncAction: "Lên lịch Reels, Story & trả lời DM",
  },
  {
    slug: "threads",
    name: "Threads",
    icon: "/assets/icons/threads.svg",
    group: "Social Media",
    syncAction: "Viết chuỗi bài ngắn & tương tác cộng đồng",
  },
  {
    slug: "youtube",
    name: "YouTube",
    icon: "/assets/icons/youtube.svg",
    group: "Social Media",
    syncAction: "Tóm tắt nội dung, viết mô tả SEO & ghim link",
  },
  {
    slug: "shopee",
    name: "Shopee",
    icon: "/assets/icons/shopee.svg",
    group: "Sàn TMĐT",
    syncAction: "Trả lời chat shop, đồng bộ đơn & đối soát phí",
  },
  {
    slug: "shopify",
    name: "Shopify",
    icon: "/assets/icons/shopify.svg",
    group: "Sàn TMĐT",
    syncAction: "Cập nhật tồn kho & xử lý thông báo đơn hàng",
  },
  {
    slug: "telegram",
    name: "Telegram",
    icon: "/assets/icons/telegram.svg",
    group: "CSKH & Nội bộ",
    syncAction: "Điều phối nhóm chat, bot báo đơn & CSKH tự động",
  },
  {
    slug: "zalo",
    name: "Zalo OA",
    icon: "/assets/icons/zalo.svg",
    group: "CSKH & Nội bộ",
    syncAction: "Chăm sóc khách cũ & gửi tin xác nhận đơn",
  },
  {
    slug: "messenger",
    name: "Messenger",
    icon: "/assets/icons/messenger.svg",
    group: "CSKH & Nội bộ",
    syncAction: "Tư vấn sản phẩm & chuyển ca cho nhân sự",
  },
  {
    slug: "google-sheets",
    name: "Google Sheets",
    icon: "/assets/icons/google-sheets.svg",
    group: "CSKH & Nội bộ",
    syncAction: "Ghi sổ thu chi, danh sách lead & tồn kho",
  },
  {
    slug: "notion",
    name: "Notion",
    icon: "/assets/icons/notion.svg",
    group: "CSKH & Nội bộ",
    syncAction: "Lưu kho tài liệu SOP & kỹ năng tùy biến",
  },
  {
    slug: "slack",
    name: "Slack",
    icon: "/assets/icons/slack.svg",
    group: "CSKH & Nội bộ",
    syncAction: "Báo cáo nhanh theo phòng ban mỗi cuối ngày",
  },
];

export const COST_COMPARISON = [
  {
    item: "Nhân sự cho toàn bộ các phòng ban",
    traditional: "60 – 120 triệu / tháng",
    deepsi: "Gói vận hành từ 299k / tháng",
  },
  {
    item: "Chi phí mua nhiều phần mềm đơn lẻ",
    traditional: "6 – 12 công cụ khác nhau",
    deepsi: "1 trạm điều hành hợp nhất",
  },
  {
    item: "Thư viện kỹ năng & quy trình mẫu",
    traditional: "Tự viết hoặc thuê ngoài tốn kém",
    deepsi: "0đ — Mở hoàn toàn, tùy biến tự do",
  },
  {
    item: "Thời gian trực kênh bán hàng",
    traditional: "8 tiếng hành chính, dễ sót đơn đêm",
    deepsi: "24/7 xuyên suốt mọi sàn & mạng xã hội",
  },
];
