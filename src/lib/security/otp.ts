import crypto from "node:crypto";
import { envConfig } from "@/lib/config/env";
import type { OtpPurpose } from "@/lib/db/models/otp.model";

const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const DIGITS = "23456789";
const MIXED_ALPHABET = `${LETTERS}${DIGITS}`;

/**
 * Generates an uppercase alphanumeric OTP guaranteed to contain both letters and digits.
 */
export function generateAlphanumericOtp(length = envConfig.otp.length): string {
  const safeLength = Math.max(6, length);
  const chars: string[] = [];

  // Guarantee at least 2 letters and 2 digits in every OTP
  chars.push(LETTERS[crypto.randomInt(0, LETTERS.length)]);
  chars.push(LETTERS[crypto.randomInt(0, LETTERS.length)]);
  chars.push(DIGITS[crypto.randomInt(0, DIGITS.length)]);
  chars.push(DIGITS[crypto.randomInt(0, DIGITS.length)]);

  while (chars.length < safeLength) {
    chars.push(MIXED_ALPHABET[crypto.randomInt(0, MIXED_ALPHABET.length)]);
  }

  // Cryptographic Fisher-Yates shuffle
  for (let i = chars.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }

  return chars.join("");
}

export function normalizeOtpCode(code: string): string {
  return code.trim().toUpperCase().replace(/\s+/g, "");
}

export function hashOtpCode(
  rawCode: string,
  email: string,
  purpose: OtpPurpose
): string {
  const normalized = normalizeOtpCode(rawCode);
  return crypto
    .createHmac("sha256", envConfig.authSecret)
    .update(`${purpose}:${email.toLowerCase().trim()}:${normalized}`)
    .digest("hex");
}

export function verifyOtpHash(
  rawCode: string,
  email: string,
  purpose: OtpPurpose,
  storedHash: string
): boolean {
  const candidateHex = hashOtpCode(rawCode, email, purpose);
  const a = Buffer.from(candidateHex, "hex");
  const b = Buffer.from(storedHash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
