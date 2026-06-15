import { cva, type VariantProps } from "class-variance-authority";
import React from "react";

const containerVariants = cva("mx-auto", {
    variants: {
        size: {
            md: "max-w-[558px] rounded-3xl px-2"
        }
    }
})

interface ContainerProps extends VariantProps<typeof containerVariants>,
    React.ComponentProps<"div"> {
        as?: keyof React.JSX.IntrinsicElements;
    }

export default function Container({
     as = "div",
     children,
     className,
     ...props
    }: ContainerProps) {
    return React.createElement(
        as,
        {
            className: containerVariants({size: "md", className}),
            ...props,
        },
        children
    )
}