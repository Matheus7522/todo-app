import { cva, type VariantProps } from "class-variance-authority";
import React from "react";


const cardVariants = cva(
    `
     border border-solid
    `, 
    {
        variants: {
            size: {
                none: "",
                card: "w-[320px] h-[700px] lg:w-[583px] lg:h-[768px] px-7 py-6 lg:px-18 lg:py-12 bg-card border-card rounded-3xl",
                cardTask: "lg:w-[437px] p-4 lg:p-5 mb-3 bg-cardTask border-cardTask text-purple rounded-xl"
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