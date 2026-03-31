"use client";

import * as React from "react";
import * as Tabs from "@radix-ui/react-tabs";

import { cn } from "@/lib/utils";

export const TextileTabs = Tabs.Root;

export const TextileTabsList = React.forwardRef<
  React.ElementRef<typeof Tabs.List>,
  React.ComponentPropsWithoutRef<typeof Tabs.List>
>(({ className, ...props }, ref) => (
  <Tabs.List
    ref={ref}
    className={cn(
      "inline-flex flex-wrap gap-2 border border-[#ded2c2] bg-[#faf6f0] p-2",
      "textile-edge shadow-soft stitch-border",
      className
    )}
    {...props}
  />
));
TextileTabsList.displayName = "TextileTabsList";

export const TextileTabsTrigger = React.forwardRef<
  React.ElementRef<typeof Tabs.Trigger>,
  React.ComponentPropsWithoutRef<typeof Tabs.Trigger>
>(({ className, ...props }, ref) => (
  <Tabs.Trigger
    ref={ref}
    className={cn(
      "px-4 py-2 text-[11px] uppercase tracking-[0.26em] text-[#7b7066] transition",
      "textile-edge border border-transparent",
      "data-[state=active]:bg-[#f1e7da] data-[state=active]:text-[#3e352d] data-[state=active]:shadow-soft",
      className
    )}
    {...props}
  />
));
TextileTabsTrigger.displayName = "TextileTabsTrigger";

export const TextileTabsContent = React.forwardRef<
  React.ElementRef<typeof Tabs.Content>,
  React.ComponentPropsWithoutRef<typeof Tabs.Content>
>(({ className, ...props }, ref) => (
  <Tabs.Content ref={ref} className={cn("mt-6", className)} {...props} />
));
TextileTabsContent.displayName = "TextileTabsContent";

