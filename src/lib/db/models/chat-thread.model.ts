import mongoose, { Document, Model, Schema } from "mongoose";

export interface IAgentStep {
  title: string;
  detail: string;
  status: "done";
}

export interface IChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  departmentId: string;
  skillUsed?: string | null;
  platformsUsed?: string[];
  steps?: IAgentStep[];
  createdAt: Date;
}

export interface IChatThread extends Document {
  userEmail: string;
  title: string;
  departmentId: string;
  messages: IChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

const AgentStepSchema = new Schema<IAgentStep>(
  {
    title: { type: String, required: true },
    detail: { type: String, required: true },
    status: { type: String, enum: ["done"], default: "done" },
  },
  { _id: false }
);

const ChatMessageSchema = new Schema<IChatMessage>(
  {
    id: { type: String, required: true },
    role: { type: String, enum: ["user", "assistant"], required: true },
    content: { type: String, required: true },
    departmentId: { type: String, required: true },
    skillUsed: { type: String, default: null },
    platformsUsed: { type: [String], default: [] },
    steps: { type: [AgentStepSchema], default: [] },
    createdAt: { type: Date, default: () => new Date() },
  },
  { _id: false }
);

const ChatThreadSchema = new Schema<IChatThread>(
  {
    userEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 140,
    },
    departmentId: {
      type: String,
      required: true,
      default: "orchestrator",
    },
    messages: {
      type: [ChatMessageSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    collection: "chat_threads",
  }
);

ChatThreadSchema.index({ userEmail: 1, updatedAt: -1 });

export const ChatThreadModel: Model<IChatThread> =
  mongoose.models.ChatThread ||
  mongoose.model<IChatThread>("ChatThread", ChatThreadSchema);
