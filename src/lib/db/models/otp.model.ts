import mongoose, { Document, Model, Schema } from "mongoose";

export type OtpPurpose = "register" | "reset-password";

export interface IOtpToken extends Document {
  email: string;
  purpose: OtpPurpose;
  codeHash: string;
  expiresAt: Date;
  lastSentAt: Date;
  attempts: number;
  consumedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const OtpTokenSchema = new Schema<IOtpToken>(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    purpose: {
      type: String,
      enum: ["register", "reset-password"],
      required: true,
    },
    codeHash: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    lastSentAt: {
      type: Date,
      required: true,
      default: () => new Date(),
    },
    attempts: {
      type: Number,
      default: 0,
    },
    consumedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: "otp_tokens",
  }
);

OtpTokenSchema.index({ email: 1, purpose: 1 }, { unique: true });
OtpTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const OtpTokenModel: Model<IOtpToken> =
  mongoose.models.OtpToken ||
  mongoose.model<IOtpToken>("OtpToken", OtpTokenSchema);
