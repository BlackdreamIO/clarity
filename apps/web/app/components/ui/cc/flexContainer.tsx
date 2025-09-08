import { Block } from "@/components/ui/cc/Block";
import { forwardRef, HTMLAttributes } from "react";

// Container
export const FlexContainer = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>((props, ref) => <Block {...props} ref={ref} />);
FlexContainer.displayName = "FlexContainer";
