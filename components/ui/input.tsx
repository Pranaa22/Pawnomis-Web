import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-pawn-text placeholder:text-white/40",
        "focus:border-white/25 focus:bg-white/7",
        className
      )}
      {...props}
    />
  );
}
