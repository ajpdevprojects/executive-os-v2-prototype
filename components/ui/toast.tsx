"use client";

import * as React from "react";
import { CheckCircle2, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastItem = { id: number; title: string; description?: string; variant?: "success" | "info" };
type ToastContextValue = { push: (t: Omit<ToastItem, "id">) => void };

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ToastItem[]>([]);
  const push = React.useCallback((t: Omit<ToastItem, "id">) => {
    const id = Date.now() + Math.random();
    setItems((cur) => [...cur, { ...t, id }]);
    setTimeout(() => setItems((cur) => cur.filter((i) => i.id !== id)), 3200);
  }, []);

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2" role="status" aria-live="polite">
        {items.map((t) => (
          <div
            key={t.id}
            className={cn(
              "flex items-start gap-2 rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-overlay)] px-3 py-2.5 shadow-[var(--shadow-lg)] animate-slide-up min-w-[260px] max-w-[340px]",
            )}
          >
            {t.variant === "success" ? (
              <CheckCircle2 size={15} className="mt-0.5 text-[var(--state-done)] shrink-0" />
            ) : (
              <Info size={15} className="mt-0.5 text-[var(--accent-400)] shrink-0" />
            )}
            <div className="min-w-0">
              <p className="text-[12.5px] font-medium text-[var(--text-primary)]">{t.title}</p>
              {t.description && <p className="text-[11.5px] text-[var(--text-tertiary)]">{t.description}</p>}
            </div>
            <button
              className="ml-auto text-[var(--text-disabled)] hover:text-[var(--text-primary)]"
              onClick={() => setItems((cur) => cur.filter((i) => i.id !== t.id))}
            >
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
