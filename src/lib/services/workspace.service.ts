import { connectToDatabase } from "@/lib/db/mongodb";
import { WorkspaceModel } from "@/lib/db/models/workspace.model";
import { AuthServiceError } from "@/lib/services/auth.service";

export interface SerializedWorkspace {
  id: string;
  name: string;
  ownerEmail: string;
  members: Array<{
    email: string;
    role: "owner" | "admin" | "member";
    addedAt: string;
  }>;
}

function serializeWorkspace(doc: {
  _id: unknown;
  name: string;
  ownerEmail: string;
  members: Array<{ email: string; role: "owner" | "admin" | "member"; addedAt: Date }>;
}): SerializedWorkspace {
  return {
    id: String(doc._id),
    name: doc.name,
    ownerEmail: doc.ownerEmail,
    members: doc.members.map((m) => ({
      email: m.email,
      role: m.role,
      addedAt: new Date(m.addedAt).toISOString(),
    })),
  };
}

export async function ensureUserWorkspace({
  userEmail,
  userName,
}: {
  userEmail: string;
  userName?: string;
}): Promise<SerializedWorkspace> {
  await connectToDatabase();
  const normalizedEmail = userEmail.toLowerCase().trim();

  const existing = await WorkspaceModel.findOne({
    "members.email": normalizedEmail,
  })
    .sort({ createdAt: 1 })
    .lean();

  if (existing) {
    return serializeWorkspace(existing);
  }

  const created = await WorkspaceModel.create({
    name: userName?.trim()
      ? `Hệ thống ${userName.trim()}`
      : `Hệ thống ${normalizedEmail.split("@")[0]}`,
    ownerEmail: normalizedEmail,
    members: [
      {
        email: normalizedEmail,
        role: "owner",
        addedAt: new Date(),
      },
    ],
  });

  return serializeWorkspace(created);
}

export async function inviteWorkspaceMember({
  actorEmail,
  workspaceId,
  memberEmail,
  role = "member",
}: {
  actorEmail: string;
  workspaceId: string;
  memberEmail: string;
  role?: "admin" | "member";
}): Promise<SerializedWorkspace> {
  await connectToDatabase();
  const normalizedActor = actorEmail.toLowerCase().trim();
  const normalizedMember = memberEmail.toLowerCase().trim();

  const workspace = await WorkspaceModel.findById(workspaceId);
  if (!workspace) {
    throw new AuthServiceError("Không tìm thấy Workspace.", 404, "NOT_FOUND");
  }

  const actor = workspace.members.find((m) => m.email === normalizedActor);
  if (!actor || (actor.role !== "owner" && actor.role !== "admin")) {
    throw new AuthServiceError(
      "Chỉ quản trị viên Workspace mới có quyền mời thành viên.",
      403,
      "FORBIDDEN"
    );
  }

  if (workspace.members.some((m) => m.email === normalizedMember)) {
    throw new AuthServiceError(
      "Email này đã thuộc Workspace rồi.",
      409,
      "ALREADY_MEMBER"
    );
  }

  workspace.members.push({
    email: normalizedMember,
    role,
    addedAt: new Date(),
  });
  await workspace.save();

  return serializeWorkspace(workspace);
}

export async function removeWorkspaceMember({
  actorEmail,
  workspaceId,
  memberEmail,
}: {
  actorEmail: string;
  workspaceId: string;
  memberEmail: string;
}): Promise<SerializedWorkspace> {
  await connectToDatabase();
  const normalizedActor = actorEmail.toLowerCase().trim();
  const normalizedTarget = memberEmail.toLowerCase().trim();

  const workspace = await WorkspaceModel.findById(workspaceId);
  if (!workspace) {
    throw new AuthServiceError("Không tìm thấy Workspace.", 404, "NOT_FOUND");
  }

  const actor = workspace.members.find((m) => m.email === normalizedActor);
  if (!actor || (actor.role !== "owner" && actor.role !== "admin")) {
    throw new AuthServiceError(
      "Chỉ quản trị viên Workspace mới có quyền xóa thành viên.",
      403,
      "FORBIDDEN"
    );
  }

  if (normalizedTarget === workspace.ownerEmail) {
    throw new AuthServiceError(
      "Không thể xóa chủ sở hữu Workspace.",
      400,
      "CANNOT_REMOVE_OWNER"
    );
  }

  workspace.members = workspace.members.filter(
    (m) => m.email !== normalizedTarget
  );
  await workspace.save();

  return serializeWorkspace(workspace);
}
