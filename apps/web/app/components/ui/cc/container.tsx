import { forwardRef, HTMLAttributes } from "react";
import { Block } from "@/components/ui/cc/Block";
// Container
export const Container = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>((props, ref) => <Block {...props} ref={ref} />);
Container.displayName = "Container";