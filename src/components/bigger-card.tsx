import { cva, type VariantProps } from "class-variance-authority";
import React from "react";


const biggerCardVariants = cva(
    `
    rounded-xl border border-solid bg-biggercard border-biggercard
    `,
    {
        variants: {
            size: {
                none: "",
                primary: "sm:px-13 sm:py-9 md:px-14 md:py-10 px-8 py-6"
            }
        },
        defaultVariants: {
            size: "none"
        }
    }
)

interface BiggerCardProps extends VariantProps<typeof biggerCardVariants>,
    React.ComponentProps<"div"> {
        as?: keyof React.JSX.IntrinsicElements
    }

export default function     BiggerCard({
    as = "div",
    size,
    children,
    className,
    ...props
}: BiggerCardProps) {
    return React.createElement(
        as,
        {
            className: biggerCardVariants({size, className}),
            ...props,
        },
        children
    )
}