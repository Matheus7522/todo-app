import { type VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";

const inputTextVariants = cva(
  `
    border-b border-solid border-purple bg-transparent outline-none
  `,
  {
    variants: {
      size: {
        primary: "pb-2 px-2",
        secondary: "px-2 h-9 sm:h-10 md:h-10 border rounded-lg",
      },

      disabled: {
        true: "pointer-events-none",
      },
    },

    defaultVariants: {
      size: "primary",
      disabled: false,
    },
  }
);

interface InputTextProps
  extends VariantProps<typeof inputTextVariants>,
    Omit<React.ComponentProps<"input">, "size" | "disabled"> {}

export default function InputText({
  size,
  disabled,
  className,
  ...props
}: InputTextProps) {
  return (
    <input
      className={inputTextVariants({
        size,
        disabled,
        className,
      })}
      {...props}
    />
  );
}