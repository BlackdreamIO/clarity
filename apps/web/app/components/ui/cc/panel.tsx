import { Block } from "@/components/ui/cc/Block";
import { forwardRef, HTMLAttributes } from "react";

// Panel
export const Panel = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>((props, ref) => <Block {...props} ref={ref} />);
Panel.displayName = "Panel";
