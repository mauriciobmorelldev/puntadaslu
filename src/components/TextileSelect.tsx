"use client";

import * as Select from "@radix-ui/react-select";

import { cn } from "@/lib/utils";

type TextileSelectProps = Select.SelectProps & {
  placeholder?: string;
  className?: string;
};

export function TextileSelect({
  placeholder,
  className,
  children,
  ...props
}: TextileSelectProps) {
  return (
    <Select.Root {...props}>
      <Select.Trigger
        className={cn(
          "flex h-10 w-full cursor-pointer items-center gap-3 border border-dashed border-[#e0d2c2] bg-[#faf6f0] px-4 text-left text-sm text-[#3e352d]",
          "textile-edge shadow-soft focus:outline-none focus:ring-2 focus:ring-[#d8cab8]/60",
          "data-[placeholder]:text-[#9c8a77]",
          className
        )}
      >
        <Select.Value placeholder={placeholder} />
        <Select.Icon className="ml-auto text-xs text-[#8b7864]">▾</Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          className={cn(
            "z-50 mt-2 w-[--radix-select-trigger-width] overflow-hidden",
            "border border-[#ded2c2] bg-[#faf6f0] p-2 text-sm text-[#5b4c40]",
            "textile-edge shadow-thread stitch-border"
          )}
        >
          <Select.Viewport className="space-y-1">{children}</Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

type TextileSelectItemProps = Select.SelectItemProps & {
  className?: string;
};

export function TextileSelectItem({
  className,
  children,
  ...props
}: TextileSelectItemProps) {
  return (
    <Select.Item
      className={cn(
        "cursor-pointer rounded-[14px] px-3 py-2 text-sm tracking-[0.12em]",
        "text-[#6a5f55] focus:bg-[#f1e7da] focus:outline-none data-[highlighted]:bg-[#f1e7da]",
        "data-[state=checked]:text-[#3e352d]",
        className
      )}
      {...props}
    >
      <Select.ItemText>{children}</Select.ItemText>
    </Select.Item>
  );
}
