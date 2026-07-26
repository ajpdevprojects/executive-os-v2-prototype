"use client";

import * as React from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { Zap } from "lucide-react";

type CtxValue = { openCapture: () => void };
const Ctx = React.createContext<CtxValue | null>(null);
export function useCapture() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useCapture must be used within CaptureProvider");
  return ctx;
}

export function CaptureProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState("");
  const { push } = useToast();
  const inputRef = React.useRef<HTMLTextAreaElement>(null);

  const openCapture = React.useCallback(() => setOpen(true), []);

  function submit() {
    if (!value.trim()) return;
    push({
      title: "Captured to Inbox",
      description: "Untriaged — appears in Execution → Inbox for owner/priority/due date.",
      variant: "success",
    });
    setValue("");
    setOpen(false);
  }

  return (
    <Ctx.Provider value={{ openCapture }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent title="Quick Capture" width={520}>
          <div className="p-4 flex flex-col gap-3">
            <textarea
              ref={inputRef}
              autoFocus
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") submit();
              }}
              placeholder="What needs to happen? e.g. “Follow up with Tomas on VendorCo pricing tier”"
              rows={3}
              className="w-full resize-none rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-sunken)] px-3 py-2.5 text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] outline-none focus:border-[var(--accent-500)]"
            />
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 text-[11.5px] text-[var(--text-tertiary)]">
                <Zap size={12} className="text-[var(--accent-400)]" />
                Lands untriaged in Inbox — under 5 seconds, no owner/priority required now.
              </p>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" onClick={submit}>
                  Capture
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  );
}
