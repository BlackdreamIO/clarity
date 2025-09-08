import React from "react";
import { HTMLMotionProps, motion } from "framer-motion";

export const Block = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<'div'>>((props, ref) => {
  return <div ref={ref} {...props} />;
});

export const MotionBlock = React.forwardRef<HTMLDivElement, HTMLMotionProps<"div">>((props, ref) => {
  return <motion.div ref={ref} {...props} />;
});

Block.displayName = 'Block';