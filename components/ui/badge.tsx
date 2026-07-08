import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border border-ink-border bg-ink-200 px-2.5 py-1 font-mono text-[11px] tracking-wide text-ink2-muted",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
