"use client";

import type { PolicyTab } from "@/components/auth/PolicyModal";

export function PolicyConsentBox({
  checked,
  onChange,
  onOpenPolicy,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  onOpenPolicy: (tab: PolicyTab) => void;
}) {
  return (
    <div className="mt-1 rounded-xl border border-[rgba(236,234,228,0.12)] bg-[#1E201F]/40 p-3">
      <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#B6B9B4]">
        <input
          id="deepsi-policy-checkbox"
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#C95B34]"
        />
        <span>
          Tôi đã đọc và đồng ý với{" "}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onOpenPolicy("terms");
            }}
            className="cursor-pointer font-semibold text-[#ECEAE4] underline decoration-[#C95B34] underline-offset-2 hover:text-[#E07B56]"
          >
            Điều khoản sử dụng
          </button>{" "}
          và{" "}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onOpenPolicy("privacy");
            }}
            className="cursor-pointer font-semibold text-[#ECEAE4] underline decoration-[#3B7A75] underline-offset-2 hover:text-[#9CD3CD]"
          >
            Chính sách bảo mật
          </button>{" "}
          của DeepSI.
        </span>
      </label>
    </div>
  );
}
