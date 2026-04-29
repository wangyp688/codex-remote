import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold whitespace-nowrap transition disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50",
  {
    variants: {
      variant: {
        default: "bg-primary px-5 py-3 text-primary-foreground shadow-[0_12px_24px_rgba(179,59,34,0.22)] hover:bg-primary/90",
        secondary: "bg-secondary px-5 py-3 text-secondary-foreground hover:bg-secondary/90",
        outline: "border bg-white/75 px-5 py-3 text-foreground hover:bg-white",
      },
      size: {
        default: "h-11",
        lg: "h-12 px-6 text-sm",
        sm: "h-9 px-4 text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  ...props
}: ButtonProps) {
  return (
    <button
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
