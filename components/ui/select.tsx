import * as React from "react";
import { cn } from "@/lib/utils";

export function Select({
  className,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-pawn-text",
        "focus:border-white/25 focus:bg-white/7",
        className
      )}
      {...props}
    />
  );
}
