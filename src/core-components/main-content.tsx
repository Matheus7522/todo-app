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
    <main className={cx("text-purple mt-1 min-h-screen flex items-center justify-center", className)} {...props}>
        {children}
    </main>
    )
}