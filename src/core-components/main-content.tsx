import React from "react"
import { cx } from "class-variance-authority"

interface MainContentProps extends React.ComponentProps<"main"> {
    centered?: boolean;
}

export default function MainContent({
    children, 
    className, 
    ...props 
}: MainContentProps) {
    return (
    <main className={cx("text-purple mt-4 md:mt-8", className)} {...props}>
        {children}
    </main>
    )
}