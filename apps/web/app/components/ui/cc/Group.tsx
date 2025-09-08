import { forwardRef } from "react";
import { Block, MotionBlock } from "./Block";
import { HTMLMotionProps } from "framer-motion";

export const Group = forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<'div'>>((props, ref) => {
    return <Block ref={ref} {...props} />
})

export const MotionGroup = forwardRef<HTMLDivElement, HTMLMotionProps<"div">>((props, ref) => {
    return <MotionBlock ref={ref} {...props} />;
})

Group.displayName = "Group";
MotionGroup.displayName = "MotionGroup";