import React from "react";
import { cn } from "@/utils/ui/cn";
import { inputCva } from "@/utils/ui/cva";
import type { InputCvaProps } from "@/utils/ui/cva";

type OmittedInputHTMLAttributes = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
>;

type InputProps = InputCvaProps & OmittedInputHTMLAttributes;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ size, intent, disabled, className, ...props }, ref) => (
    <input
      ref={ref}
      disabled={disabled}
      className={cn(inputCva({ size, intent, disabled }), className)}
      {...props}
    />
  ),
);

export default Input;
