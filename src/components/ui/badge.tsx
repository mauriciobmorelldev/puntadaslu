import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border border-sand-200 px-3 py-1 text-xs font-medium transition",
  {
    variants: {
      variant: {
        default: "bg-clay-200 text-ink-700",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "text-ink-700",
        textile: "tag-paper text-ink-700",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
