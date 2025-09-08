import { forwardRef, HTMLAttributes, Ref } from "react";
import { Block } from "./Block";

// Aside
export const Aside = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>((props, ref) => <Block {...props} ref={ref} />);
Aside.displayName = "Aside";

