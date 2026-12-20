import React from "react";
import { cn } from "@/utils/ui/cn";
import { buttonCva } from "@/utils/ui/cva";
import type { ButtonCvaProps } from "@/utils/ui/cva";

type IntersectedButtonProps = ButtonCvaProps &
  React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({
  size,
  intent,
  disabled,
  className,
  children,
  ...props
}: IntersectedButtonProps) => {
  return (
    <button
      disabled={disabled}
      className={cn(buttonCva({ size, intent, disabled }), className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;