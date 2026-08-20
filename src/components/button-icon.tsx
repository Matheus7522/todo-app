import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes, ComponentType, SVGProps } from "react";

const buttonIconVariants = cva("cursor-pointer", {
    variants: {
        variant: {
            primary: "w-[28px] h-[28px] sm:w-[30px] sm:h-[30px] md:w-[30px] md:h-[30px] lg:w-[26px] lg:h-[26px] fill-purple hover:fill-purplee bg-purple-500 flex items-center justify-center hover:scale-95 duration-80 hover:shadow-l hover:shadow-purple-500/40",
            secondary: "w-[32px] h-[26px] sm:w-[36px] sm:h-[30px] md:w-[36px] md:h-[30px] lg:w-[52px] lg:h-[36px] fill-white hover:fill-whitee rounded-lg bg-purple bg-purple-500 flex items-center justify-center transition-all hover:scale-95",
            tertiary: "w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] md:w-[28px] md:h-[28px] lg:w-[24px] lg:h-[24px] fill-purple hover:fill-purplee bg-purple-500 flex items-center justify-center transition-transform hover:scale-95 duration-80 hover:shadow-l hover:shadow-purple-500/40",
            quaternary: "w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] md:w-[28px] md:h-[28px] lg:w-[21px] lg:h-[21px] fill-purple hover:fill-purplee bg-purple-500 flex items-center justify-center transition-transform hover:scale-95 duration-80 hover:shadow-l hover:shadow-purple-500/40"
        },

        disabled: {
            true: "opacity-50 pointer-events-none",
        },
    },
    defaultVariants: {
        variant: "primary",
        disabled: false,
    }
})

interface ButtonIconProps 
extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled">, VariantProps<typeof buttonIconVariants> {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    checked?: boolean;
}

export default function ButtonIcon({
    icon: Icon,
    variant,
    disabled,
    className,
    ...props
}: ButtonIconProps) {
    return <button className={buttonIconVariants({className, disabled, variant})} {...props}>
        <Icon className={buttonIconVariants({variant})} />
    </button>
}