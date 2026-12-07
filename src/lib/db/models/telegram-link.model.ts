import mongoose, { Document, Model, Schema } from "mongoose";

export interface ITelegramLinkToken extends Document {
  token: string;
  userEmail: string;
  workspaceId: string;
  expiresAt: Date;
  consumedAt?: Date | null;
  createdAt: Date;
}

const TelegramLinkTokenSchema = new Schema<ITelegramLinkToken>(
  {
    token: { type: String, required: true, unique: true, index: true },
    userEmail: { type: String, required: true, lowercase: true, trim: true },
    workspaceId: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    consumedAt: { type: Date, default: null },
  },
  {
    timestamps: true,
    collection: "telegram_link_tokens",
  }
);

TelegramLinkTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const TelegramLinkTokenModel: Model<ITelegramLinkToken> =
  mongoose.models.TelegramLinkToken ||
  mongoose.model<ITelegramLinkToken>(
    "TelegramLinkToken",
    TelegramLinkTokenSchema
  );
