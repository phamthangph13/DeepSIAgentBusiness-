import mongoose, { Document, Model, Schema } from "mongoose";

export interface IWorkspaceMember {
  email: string;
  role: "owner" | "admin" | "member";
  addedAt: Date;
}

export interface IWorkspace extends Document {
  name: string;
  ownerEmail: string;
  members: IWorkspaceMember[];
  createdAt: Date;
  updatedAt: Date;
}

const WorkspaceMemberSchema = new Schema<IWorkspaceMember>(
  {
    email: { type: String, required: true, lowercase: true, trim: true },
    role: {
      type: String,
      enum: ["owner", "admin", "member"],
      default: "member",
    },
    addedAt: { type: Date, default: () => new Date() },
  },
  { _id: false }
);

const WorkspaceSchema = new Schema<IWorkspace>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    ownerEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    members: {
      type: [WorkspaceMemberSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    collection: "workspaces",
  }
);

WorkspaceSchema.index({ "members.email": 1 });

export const WorkspaceModel: Model<IWorkspace> =
  mongoose.models.Workspace ||
  mongoose.model<IWorkspace>("Workspace", WorkspaceSchema);
