import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  { variants: {
      variant: {
        default: "bg-pine-700 text-white shadow-glow hover:bg-pine-600",
        gold: "bg-gradient-to-r from-gold-500 to-gold-400 text-white shadow-lg shadow-gold-500/25 hover:brightness-110",
        outline: "border border-pine-200 bg-white/70 shadow-sm backdrop-blur hover:border-pine-300 hover:bg-pine-50 hover:text-pine-900",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        whatsapp: "bg-[#25d366] text-white shadow-lg shadow-green-500/25 hover:brightness-105",
      },
      size: { default: "h-11 px-6", sm: "h-9 px-4", lg: "h-[52px] px-8 text-base", icon: "h-10 w-10" },
    }, defaultVariants: { variant: "default", size: "default" } }
);
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => (
  <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
));
Button.displayName = "Button";
export { Button, buttonVariants };
