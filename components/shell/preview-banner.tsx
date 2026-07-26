"use client";

import * as React from "react";
import { Sparkles, X } from "lucide-react";

const STORAGE_KEY = "eos-preview-banner-dismissed";

export function PreviewBanner() {
  const [dismissed, setDismissed] = React.useState(true);

  React.useEffect(() => {
    setDismissed(window.localStorage.getItem(STORAGE_KEY) === "1");
  }, []);

  if (dismissed) return null;

  return (
    <div className="flex items-center gap-2 bg-[var(--accent-600)] px-3 py-1.5 text-[12px] text-white shrink-0">
      <Sparkles size={13} className="shrink-0" />
      <p className="min-w-0 flex-1 truncate">
        <span className="font-semibold">Design prototype</span> — an interactive preview demonstrating the future direction of
        Executive OS. Not a finished product; all data is mock; nothing here is connected to production.
      </p>
      <button
        onClick={() => {
          window.localStorage.setItem(STORAGE_KEY, "1");
          setDismissed(true);
        }}
        className="shrink-0 rounded p-0.5 hover:bg-white/15"
        aria-label="Dismiss"
      >
        <X size={13} />
      </button>
    </div>
  );
}
