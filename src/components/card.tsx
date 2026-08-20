import { cva, type VariantProps } from "class-variance-authority";
import React from "react";


const cardVariants = cva(
    `
    rounded-xl border border-solid
    `, 
    {
        variants: {
            size: {
                none: "",
                card: "lg:w-[583px] lg:h-[768px] lg:px-18 lg:py-12 bg-card border-card",
                cardTask: "lg:w-[437px] lg:p-5 mb-3 bg-cardTask border-cardTask text-purple"
            }
        },
        defaultVariants: {
            size: "none"
        }
    }
);

interface CardProps extends VariantProps<typeof cardVariants>,
    React.ComponentProps<"div"> {
        as?: keyof React.JSX.IntrinsicElements
    }

export default function Card({ 
    as = "div",
    size,
    children,
    className,
    ...props
}: CardProps) {
    return React.createElement(
        as,
        {
            className: cardVariants({size, className}),
            ...props
        },
        children
    )
}