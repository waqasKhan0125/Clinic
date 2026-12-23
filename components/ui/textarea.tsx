import * as React from "react";
import { cn } from "@/lib/utils";
const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea ref={ref}
    className={cn("flex min-h-[90px] w-full rounded-2xl border border-pine-100 bg-mint-50/60 px-4 py-3.5 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", className)}
    {...props} />
));
Textarea.displayName = "Textarea";
export { Textarea };
