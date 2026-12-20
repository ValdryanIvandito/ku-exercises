import React from "react";
import { unstable_PasswordToggleField as PasswordToggleField } from "radix-ui";
import { cn } from "@/utils/ui/cn";
import { inputPasswordCva } from "@/utils/ui/cva";
import type { InputPasswordCvaProps } from "@/utils/ui/cva";

import { IconEye, IconEyeSlash } from "./Icon";

type OmittedInputHTMLAttributes = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size" | "autoComplete"
>;

type AutoCompleteEnum = {
  autoComplete?: "current-password" | "new-password";
};

type IntersectedInputPasswordProps = InputPasswordCvaProps &
  OmittedInputHTMLAttributes &
  AutoCompleteEnum;

const InputPassword = React.forwardRef<
  HTMLInputElement,
  IntersectedInputPasswordProps
>(({ size, intent, disabled, className, placeholder, ...props }, ref) => {
  return (
    <PasswordToggleField.Root>
      <div className={cn(inputPasswordCva({ size, intent, disabled }))}>
        <PasswordToggleField.Input
          className={cn(
            "placeholder:text-color-txt-muted min-w-0 flex-1 outline-0",
            className,
          )}
          ref={ref}
          disabled={disabled}
          placeholder={placeholder}
          {...props}
        />
        <PasswordToggleField.Toggle disabled={disabled}>
          <PasswordToggleField.Icon
            visible={<IconEye />}
            hidden={<IconEyeSlash />}
          />
        </PasswordToggleField.Toggle>
      </div>
    </PasswordToggleField.Root>
  );
});

export default InputPassword;
