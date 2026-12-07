import mongoose, { Document, Model, Schema } from "mongoose";

export type ChannelAuthMode = "oauth2" | "telegram-bot" | "token" | "sandbox";

export interface IChannelConnection extends Document {
  workspaceId: string;
  userEmail: string;
  platformSlug: string;
  platformName: string;
  accountLabel: string;
  externalAccountId?: string | null;
  authMode: ChannelAuthMode;
  encryptedAccessToken?: string | null;
  encryptedRefreshToken?: string | null;
  scopes: string[];
  status: "connected" | "disconnected";
  connectedAt: Date;
  lastSyncedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const ChannelConnectionSchema = new Schema<IChannelConnection>(
  {
    workspaceId: {
      type: String,
      required: true,
      index: true,
    },
    userEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    platformSlug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    platformName: {
      type: String,
      required: true,
      trim: true,
    },
    accountLabel: {
      type: String,
      required: true,
      trim: true,
    },
    externalAccountId: {
      type: String,
      default: null,
    },
    authMode: {
      type: String,
      enum: ["oauth2", "telegram-bot", "token", "sandbox"],
      required: true,
    },
    encryptedAccessToken: {
      type: String,
      default: null,
    },
    encryptedRefreshToken: {
      type: String,
      default: null,
    },
    scopes: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["connected", "disconnected"],
      default: "connected",
    },
    connectedAt: {
      type: Date,
      default: () => new Date(),
    },
    lastSyncedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: "channel_connections",
  }
);

ChannelConnectionSchema.index(
  { workspaceId: 1, platformSlug: 1 },
  { unique: true }
);

export const ChannelConnectionModel: Model<IChannelConnection> =
  mongoose.models.ChannelConnection ||
  mongoose.model<IChannelConnection>(
    "ChannelConnection",
    ChannelConnectionSchema
  );
