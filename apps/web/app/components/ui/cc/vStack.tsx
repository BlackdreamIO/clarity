import { cn } from "@/utils/utils";
import React from "react";

export const VStack = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(`flex flex-col gap-2`, className)}
      {...props}
    />
  );
});

VStack.displayName = "VStack";
