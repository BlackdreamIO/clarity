import { cn } from "@/utils/utils";
import React from "react";

export const HStack = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(`flex flex-row gap-2`, className)}
      {...props}
    />
  );
});

HStack.displayName = "HStack";
