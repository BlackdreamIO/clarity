import { Block } from "@/components/ui/cc/Block";
import { forwardRef, HTMLAttributes } from "react";

// Vertical
export const Vertical = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>((props, ref) => <Block {...props} ref={ref} />);
Vertical.displayName = "Vertical";