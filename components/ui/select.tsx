import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
/** shadcn-style select using a native element (accessible, mobile friendly). */
const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(({ className, children, ...props }, ref) => (
  <div className="relative">
    <select ref={ref}
      className={cn("flex h-11 w-full appearance-none rounded-xl border border-input bg-background px-3.5 pr-10 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", className)}
      {...props}>{children}</select>
    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" />
  </div>
));
Select.displayName = "Select";
export { Select };
