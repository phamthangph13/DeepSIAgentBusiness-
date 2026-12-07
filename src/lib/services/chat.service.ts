import crypto from "node:crypto";
import { DEPARTMENT_AGENTS, OPEN_SKILLS } from "@/data/deepsi-content";
import { connectToDatabase } from "@/lib/db/mongodb";
import {
  ChatThreadModel,
  IAgentStep,
  IChatMessage,
} from "@/lib/db/models/chat-thread.model";

export interface SerializedChatThread {
  id: string;
  title: string;
  departmentId: string;
  updatedAt: string;
  messages: Array<{
    id: string;
    role: "user" | "assistant";
    content: string;
    departmentId: string;
    skillUsed?: string | null;
    platformsUsed?: string[];
    steps?: IAgentStep[];
    createdAt: string;
  }>;
}

function serializeThread(doc: {
  _id: unknown;
  title: string;
  departmentId: string;
  updatedAt: Date;
  messages: IChatMessage[];
}): SerializedChatThread {
  return {
    id: String(doc._id),
    title: doc.title,
    departmentId: doc.departmentId,
    updatedAt: doc.updatedAt.toISOString(),
    messages: doc.messages.map((m) => ({
      id: m.id,
      role: m.role,
      content: m.content,
      departmentId: m.departmentId,
      skillUsed: m.skillUsed ?? null,
      platformsUsed: m.platformsUsed ?? [],
      steps: m.steps ?? [],
      createdAt: new Date(m.createdAt).toISOString(),
    })),
  };
}

function buildDepartmentResponse({
  prompt,
  departmentId,
  skillId,
  platforms,
  userName,
}: {
  prompt: string;
  departmentId: string;
  skillId?: string | null;
  platforms: string[];
  userName: string;
}): { content: string; steps: IAgentStep[]; resolvedDeptName: string } {
  const dept = DEPARTMENT_AGENTS.find((d) => d.id === departmentId);
  const skill = OPEN_SKILLS.find((s) => s.id === skillId);
  const channelText =
    platforms.length > 0 ? platforms.join(", ") : "Hệ thống nội bộ DeepSI";
  const resolvedDeptName = dept ? dept.name : "Điều phối Tổng DeepSI";

  const steps: IAgentStep[] = [
    {
      title: `Tiếp nhận lệnh tại ${resolvedDeptName}`,
      detail: `Đọc ngữ cảnh cho ${userName} trên kênh: ${channelText}.`,
      status: "done",
    },
    {
      title: skill
        ? `Nạp kỹ năng mở: ${skill.name}`
        : "Chọn quy trình xử lý chuẩn phòng ban",
      detail: skill
        ? `${skill.trigger} → ${skill.output}`
        : `Áp dụng bộ tiêu chuẩn vận hành của ${resolvedDeptName}.`,
      status: "done",
    },
    {
      title: "Xuất phương án hành động",
      detail: "Đã cấu trúc đầu việc, mẫu nội dung và bước triển khai tiếp theo.",
      status: "done",
    },
  ];

  let body = "";
  switch (departmentId) {
    case "marketing":
      body = `Đã phân tích yêu cầu: "${prompt}"\n\n1. Đề xuất góc tiếp cận (${channelText}):\n• Chia 3 nhóm nội dung: Nỗi đau thực tế (40%), Chứng minh hiệu quả/Case thật (35%), Ưu đãi chuyển đổi trực tiếp (25%).\n• Từ khóa trọng tâm: tập trung vào nhóm tìm kiếm có ý định mua cao và gắn link tracking riêng cho từng kênh.\n\n2. Lịch chạy gợi ý 7 ngày:\n• Ngày 1–2: Test 2 hook mở đầu ngắn dưới 15 giây + bài viết phân tích sâu.\n• Ngày 3–5: Dồn ngân sách vào mẫu có CTR cao nhất, tắt nhóm chi phí/đơn vượt ngưỡng.\n• Ngày 6–7: Retarget toàn bộ tệp đã xem hoặc nhắn tin chưa chốt.`;
      break;
    case "content":
      body = `Đã biên tập gói nội dung đa định dạng cho yêu cầu: "${prompt}"\n\n• Bản ngắn (Threads / TikTok Caption):\n"Đừng làm thủ công 5 việc lặp lại mỗi ngày nữa. Chuyển sang quy trình tự động gọn nhẹ — tiết kiệm 3 tiếng vận hành ngay tuần đầu."\n\n• Kịch bản video dọc 30s:\n[0-5s Hook]: Mở thẳng vấn đề khách đang gặp khi vận hành thủ công.\n[5-20s Demo]: Show kết quả trước/sau khi áp dụng quy trình mới.\n[20-30s CTA]: Kêu gọi để lại bình luận hoặc bấm vào giỏ hàng / link bio.\n\n• Gợi ý tối ưu: Nhân bản giọng văn này vào Custom Skill để giữ đồng nhất trên ${channelText}.`;
      break;
    case "accounting":
      body = `Đã lập bảng kiểm tra đối soát cho yêu cầu: "${prompt}"\n\n1. Cấu trúc tách dòng tiền đề xuất (${channelText}):\n• Doanh thu gộp theo mã đơn hoàn thành.\n• Chiết khấu & phí sàn (phí cố định, phí thanh toán, voucher đồng tài trợ).\n• Chi phí vận hành & hoa hồng Affiliate thực chi.\n• Lợi nhuận ròng = Doanh thu gộp − Tổng phí sàn − Giá vốn − Chi phí Ads/Affiliate.\n\n2. Cảnh báo cần rà:\n• Đánh dấu đỏ các SKU có biên lợi nhuận ròng dưới 12% hoặc tỷ lệ hoàn đơn vượt 8%.\n• Xuất tự động sang Google Sheets lúc 22:00 hằng ngày.`;
      break;
    case "sales":
    case "cskh":
      body = `Đã chuẩn hóa kịch bản phản hồi & chốt đơn cho: "${prompt}"\n\n• Mẫu trả lời nhanh (dưới 8 giây trên ${channelText}):\n"Chào anh/chị, sản phẩm mình quan tâm hiện vẫn còn sẵn kho ạ. Nếu đặt ngay trong hôm nay bên em hỗ trợ kiểm tra đơn ưu tiên và áp thêm mã giảm giá riêng. Anh/chị nhắn giúp em số lượng hoặc phân loại để em lên đơn nháp luôn nhé!"\n\n• Quy tắc phân luồng:\n1. Khách hỏi tồn kho / giá / phí ship → Agent trả lời ngay kèm nút chốt đơn.\n2. Khách khiếu nại hoặc đổi trả phức tạp → Gắn thẻ ưu tiên và đẩy thông báo cho nhân sự trực ca.`;
      break;
    default:
      body = `Điều phối Tổng DeepSI đã tiếp nhận yêu cầu: "${prompt}"\n\nPhương án phối hợp liên phòng ban trên ${channelText}:\n• Marketing & Content: Khởi tạo thông điệp và nội dung kéo traffic đúng tệp.\n• Sales & CSKH: Trực chiến phản hồi khách hàng 24/7, không để sót inbox.\n• Kế toán & Kho vận: Đối soát tồn kho, phí sàn và cập nhật lãi ròng theo ngày.\n\nBạn có thể chọn trực tiếp một phòng ban ở cột bên trái hoặc gắn thêm Kỹ năng mở ở bảng bên phải để đi sâu vào từng khâu.`;
      break;
  }

  if (skill) {
    body += `\n\n[Đã áp dụng kỹ năng: ${skill.name} — ${skill.output}]`;
  }

  return { content: body, steps, resolvedDeptName };
}

export async function listUserThreads(
  userEmail: string
): Promise<SerializedChatThread[]> {
  await connectToDatabase();
  const docs = await ChatThreadModel.find({
    userEmail: userEmail.toLowerCase().trim(),
  })
    .sort({ updatedAt: -1 })
    .limit(30)
    .lean();

  return docs.map((d) =>
    serializeThread({
      _id: d._id,
      title: d.title,
      departmentId: d.departmentId,
      updatedAt: d.updatedAt,
      messages: d.messages,
    })
  );
}

export async function createUserThread({
  userEmail,
  departmentId,
  title,
}: {
  userEmail: string;
  departmentId: string;
  title?: string;
}): Promise<SerializedChatThread> {
  await connectToDatabase();
  const dept = DEPARTMENT_AGENTS.find((d) => d.id === departmentId);
  const resolvedTitle =
    title?.trim() ||
    (dept ? `Phiên ${dept.name}` : "Phiên điều hành mới");

  const created = await ChatThreadModel.create({
    userEmail: userEmail.toLowerCase().trim(),
    departmentId: departmentId || "orchestrator",
    title: resolvedTitle,
    messages: [],
  });

  return serializeThread(created);
}

export async function deleteUserThread({
  userEmail,
  threadId,
}: {
  userEmail: string;
  threadId: string;
}): Promise<boolean> {
  await connectToDatabase();
  const result = await ChatThreadModel.deleteOne({
    _id: threadId,
    userEmail: userEmail.toLowerCase().trim(),
  });
  return result.deletedCount > 0;
}

export async function sendChatMessage({
  userEmail,
  userName,
  threadId,
  departmentId,
  prompt,
  skillId,
  platforms,
}: {
  userEmail: string;
  userName: string;
  threadId?: string | null;
  departmentId: string;
  prompt: string;
  skillId?: string | null;
  platforms: string[];
}): Promise<SerializedChatThread> {
  await connectToDatabase();
  const normalizedEmail = userEmail.toLowerCase().trim();

  let thread = threadId
    ? await ChatThreadModel.findOne({
        _id: threadId,
        userEmail: normalizedEmail,
      })
    : null;

  if (!thread) {
    const cleanTitle =
      prompt.trim().length > 52
        ? `${prompt.trim().slice(0, 52)}...`
        : prompt.trim();
    thread = await ChatThreadModel.create({
      userEmail: normalizedEmail,
      departmentId: departmentId || "orchestrator",
      title: cleanTitle,
      messages: [],
    });
  } else if (thread.messages.length === 0) {
    thread.title =
      prompt.trim().length > 52
        ? `${prompt.trim().slice(0, 52)}...`
        : prompt.trim();
    thread.departmentId = departmentId || thread.departmentId;
  }

  const userMsg: IChatMessage = {
    id: crypto.randomUUID(),
    role: "user",
    content: prompt.trim(),
    departmentId,
    skillUsed: skillId ?? null,
    platformsUsed: platforms,
    steps: [],
    createdAt: new Date(),
  };

  const reply = buildDepartmentResponse({
    prompt: prompt.trim(),
    departmentId,
    skillId,
    platforms,
    userName,
  });

  const assistantMsg: IChatMessage = {
    id: crypto.randomUUID(),
    role: "assistant",
    content: reply.content,
    departmentId,
    skillUsed: skillId ?? null,
    platformsUsed: platforms,
    steps: reply.steps,
    createdAt: new Date(),
  };

  thread.messages.push(userMsg, assistantMsg);
  thread.departmentId = departmentId || thread.departmentId;
  await thread.save();

  return serializeThread(thread);
}
