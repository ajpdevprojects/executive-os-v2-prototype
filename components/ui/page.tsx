import { cn } from "@/lib/utils";

export function PageContainer({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1180px] px-4 py-6 md:px-8 md:py-8", className)}>{children}</div>;
}

export function SectionHeading({
  children,
  action,
  className,
}: {
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center justify-between mb-3", className)}>
      <h2 className="text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)]">{children}</h2>
      {action}
    </div>
  );
}
