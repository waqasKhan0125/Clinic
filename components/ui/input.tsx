import * as React from "react";
import { cn } from "@/lib/utils";
const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, type, ...props }, ref) => (
  <input type={type} ref={ref}
    className={cn("flex h-12 w-full rounded-2xl border border-pine-100 bg-mint-50/60 px-4 py-2 text-sm shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 hover:border-pine-200 focus-visible:border-pine-400 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pine-500/15 disabled:cursor-not-allowed disabled:opacity-50", className)}
    {...props} />
));
Input.displayName = "Input";
export { Input };
