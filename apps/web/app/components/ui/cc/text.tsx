import { cn } from "@/utils/utils";
import React, { forwardRef, HTMLAttributes } from "react";

export const Text = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentPropsWithoutRef<'p'>
>(({ className, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn(`text-sm leading-relaxed plus-jakarta-sans`, className)}
      {...props}
    />
  );
});

Text.displayName = "Text";

// Paragraph
export const Paragraph = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>((props, ref) => <Text {...props} ref={ref} />);
Paragraph.displayName = "Paragraph";

// Description
export const ShortDescription = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>((props, ref) => <Text {...props} ref={ref} />);
ShortDescription.displayName = "ShortDescription";

// Description
export const Description = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>((props, ref) => <Text {...props} ref={ref} />);
Description.displayName = "Description";
