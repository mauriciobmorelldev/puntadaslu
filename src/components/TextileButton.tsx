import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";

type TextileButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: Variant;
};

export default function TextileButton({
  asChild,
  variant = "primary",
  className,
  ...props
}: TextileButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(
        "relative z-[1] inline-flex cursor-pointer items-center justify-center gap-2 px-5 py-2 text-[12px] font-medium uppercase tracking-[0.24em] transition",
        "textile-edge focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb7a3]/60",
        variant === "primary" &&
          "border border-[#2f2822] text-white shadow-soft hover:bg-[#1f1914]",
        variant === "outline" &&
          "border border-transparent bg-[#faf6f0] text-[#5b4c40] shadow-soft stitch-border hover:bg-[#f1e7da]",
        variant === "ghost" && "border border-transparent text-[#5b4c40]",
        className
      )}
      {...props}
    />
  );
}
