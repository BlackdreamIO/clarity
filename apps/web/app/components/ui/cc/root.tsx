import { Block } from "@/components/ui/cc/Block";
import { forwardRef, HTMLAttributes } from "react";

// Root
export const Root = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>((props, ref) => <Block {...props} ref={ref} />);
Root.displayName = "Root";