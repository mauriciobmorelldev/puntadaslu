import * as React from "react";

import { cn } from "@/lib/utils";

type TextileInputProps = React.InputHTMLAttributes<HTMLInputElement>;

export default function TextileInput({ className, ...props }: TextileInputProps) {
  return (
    <input
      className={cn(
        "h-10 w-full border border-dashed border-[#e0d2c2] bg-[#faf6f0] px-4 text-sm text-[#3e352d]",
        "textile-edge shadow-soft focus:outline-none focus:ring-2 focus:ring-[#d8cab8]/60",
        className
      )}
      {...props}
    />
  );
}
