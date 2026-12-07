"use client";

export interface ConfiguredProviders {
  google: boolean;
  facebook: boolean;
  github: boolean;
}

const PROVIDERS: Array<{
  id: "google" | "facebook" | "github";
  label: string;
  icon: string;
}> = [
  { id: "google", label: "Google", icon: "/assets/icons/google-icon.svg" },
  { id: "facebook", label: "Facebook", icon: "/assets/icons/facebook.svg" },
  { id: "github", label: "GitHub", icon: "/assets/icons/github.svg" },
];

export function SocialAuthButtons({
  loadingProvider,
  onSelect,
}: {
  loadingProvider: string | null;
  onSelect: (provider: "google" | "facebook" | "github") => void;
}) {
  return (
    <>
      <div className="mt-5 grid grid-cols-3 gap-2">
        {PROVIDERS.map((provider) => (
          <button
            key={provider.id}
            type="button"
            onClick={() => onSelect(provider.id)}
            disabled={loadingProvider !== null}
            aria-label={`Tiếp tục với ${provider.label}`}
            className="btn-tactile flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#ECEAE4] px-3 py-2 text-xs font-semibold text-[#1E201F] hover:bg-[#DEDBD3] disabled:opacity-60"
          >
            <img
              src={provider.icon}
              alt={provider.label}
              width={18}
              height={18}
              className="h-4 w-4 shrink-0"
            />
            <span>
              {loadingProvider === provider.id ? "..." : provider.label}
            </span>
          </button>
        ))}
      </div>

      <div className="my-4 flex items-center gap-3">
        <span className="h-px flex-1 bg-[rgba(236,234,228,0.12)]" />
        <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#B6B9B4]">
          hoặc dùng email &amp; mật khẩu
        </span>
        <span className="h-px flex-1 bg-[rgba(236,234,228,0.12)]" />
      </div>
    </>
  );
}
