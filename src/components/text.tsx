import { cva, type VariantProps } from "class-variance-authority";
import React, { type ElementType, type HTMLAttributes, type ReactNode } from "react"

const textVariants = cva("", {
    variants: {
        size: {
            primary:"",
            secondary: "text-xs sm:text-sm md:text-sm lg:text-"
        }
    },
    defaultVariants: {
        size: "primary"
    }
})

interface TextProps extends VariantProps<typeof textVariants>, HTMLAttributes<HTMLElement> {
    as?: ElementType;
    className?: string;
    children: ReactNode;
}

export default function Text({
     as: Component = "span",
     className,
     size,
     children,
     ...props
    }: TextProps) {
    return React.createElement(
        Component,
        {
            className: textVariants({size, className}) ,
            ...props,
        },
        children,
    )
}