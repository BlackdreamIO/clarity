import { cn } from "@/utils/utils";
import React from "react";

export const Heading = React.forwardRef<
  HTMLHeadingElement,
  React.ComponentPropsWithoutRef<'h1'>
>(({ className, ...props }, ref) => {
  return (
    <h1
      ref={ref}
      className={cn(`text-2xl font-semibold`, className)}
      {...props}
    />
  );
});

Heading.displayName = "Heading";
