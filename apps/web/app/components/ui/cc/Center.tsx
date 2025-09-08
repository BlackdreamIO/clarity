import { ComponentPropsWithoutRef, forwardRef } from "react";
import { Block } from "./Block";
import { cn } from "@/utils/utils";

export const Center = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(({ ...props }, ref) => {
    return (
        <Block
            ref={ref}
            className={cn("flex items-center justify-center", props.className)}
            {...props}
        />
    )
})

Center.displayName = "Center";
