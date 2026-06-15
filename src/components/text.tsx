import React, { type ElementType, type HTMLAttributes, type ReactNode } from "react"

interface TextProps extends HTMLAttributes<HTMLElement> {
    as?: ElementType;
    className?: string;
    children: ReactNode;
}

export default function Text({
     as: Component = "span",
     className,
     children,
     ...props
    }: TextProps) {
    return React.createElement(
        Component,
        {
            className,
            ...props,
        },
        children,
    )
}