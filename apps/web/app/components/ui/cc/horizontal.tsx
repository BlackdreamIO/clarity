import { forwardRef, HTMLAttributes } from "react";
import { Block } from "./Block";

// Horizontal
export const Horizontal = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>((props, ref) => <Block {...props} ref={ref} />);
Horizontal.displayName = "Horizontal";