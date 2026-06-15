import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes, ComponentType, SVGProps } from "react";

const buttonIconVariants = cva("cursor-pointer", {
    variants: {
        variant: {
            primary: "w-[30px] h-[30px] fill-purple hover:fill-purplee bg-purple-500 flex items-center justify-center transition-transform hover:scale-95 duration-100 hover:shadow-l hover:shadow-purple-500/40",
            secondary: "md:w-[40px] sm:w-[40px] w-[36px] md:h-[40px] sm:h-[40px] h-[36px]  fill-white hover:fill-whitee rounded-lg bg-purple bg-purple-500 flex items-center justify-center transition-all duration-100 hover:bg-purple-400 hover:shadow-l hover:shadow-purple-500/40 active:scale-95",
            tertiary: "w-[28px] h-[28px] fill-purple hover:fill-purplee bg-purple-500 flex items-center justify-center transition-transform hover:scale-95 duration-100 hover:shadow-l hover:shadow-purple-500/40"
        }
    },
    defaultVariants: {
        variant: "primary"
    }
})

interface ButtonIconProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonIconVariants> {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export default function ButtonIcon({
    icon: Icon,
    variant,
    className,
    ...props
}: ButtonIconProps) {
    return <button className={className} {...props}>
        <Icon className={buttonIconVariants({variant})} />
    </button>
}