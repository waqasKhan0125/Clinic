import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
/** shadcn-style select using a native element (accessible, mobile friendly). */
const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(({ className, children, ...props }, ref) => (
  <div className="relative">
    <select ref={ref}
      className={cn("flex h-12 w-full appearance-none rounded-2xl border border-pine-100 bg-mint-50/60 px-4 pr-10 py-2 text-sm font-medium shadow-sm transition-all duration-200 hover:border-pine-200 focus-visible:border-pine-400 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pine-500/15 disabled:opacity-50", className)}
      {...props}>{children}</select>
    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" />
  </div>
));
Select.displayName = "Select";
export { Select };
