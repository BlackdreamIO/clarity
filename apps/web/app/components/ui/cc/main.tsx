import { Block } from "@/components/ui/cc/Block";
import { forwardRef, HTMLAttributes } from "react";

// Main
export const Main = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>((props, ref) => <Block {...props} ref={ref} />);
Main.displayName = "Main";