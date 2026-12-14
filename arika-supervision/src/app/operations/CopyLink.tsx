"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

export function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center gap-2.5 rounded-xl bg-white/10 px-3.5 py-2.5">
      <Link2 className="size-4 text-white/70" />
      <span className="flex-1 truncate text-[13px] text-white/90">{url}</span>
      <button
        onClick={async () => {
          await navigator.clipboard?.writeText(`https://${url}`).catch(() => {});
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        }}
        className="flex items-center gap-1 text-[13px] font-semibold text-[#ff5a61] transition-colors hover:text-white"
      >
        {copied && <Check className="size-3.5" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
