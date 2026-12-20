import { cva, type VariantProps } from "class-variance-authority";

export const inputCva = cva(
  "w-full min-w-0 flex-1 outline-0 rounded-sm border placeholder:text-color-txt-muted user-invalid:border-color-sts-danger user-invalid:focus:border-color-sts-danger",
  {
    variants: {
      size: {
        sm: "h-7 px-2.5 text-caption-default",
        md: "h-8.5 px-3 text-body-sm",
      },
      intent: {
        default: "border-color-bdr-default focus:border-color-bdr-focus",
        error: "border-color-sts-danger",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed",
      },
    },
    defaultVariants: {
      size: "md",
      intent: "default",
    },
  },
);

export const inputPasswordCva = cva(
  "flex w-full items-center justify-between outline-0 rounded-sm border has-user-invalid:border-color-sts-danger has-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-7 px-2.5 gap-1 text-caption-default",
        md: "h-8.5 px-3 gap-1.5 text-body-sm",
      },
      intent: {
        default: "border-color-bdr-default focus-within:border-color-bdr-focus",
        error: "border-color-sts-danger",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed",
      },
    },
    defaultVariants: {
      size: "md",
      intent: "default",
    },
  },
);

export const buttonCva = cva("cursor-pointer rounded-sm", {
  variants: {
    size: {
      sm: "h-7 px-2.5 text-caption-md",
      md: "h-8.5 px-3 text-body-sm-md",
      lg: "h-10 px-4 text-body-default-md",
    },
    intent: {
      primary:
        "text-color-txt-on-accent bg-color-btn-primary hover:bg-color-btn-primary-hover",
      secondary:
        "text-color-txt-primary bg-color-bg-surface-raised hover:bg-color-bg-surface-hover",
    },
    disabled: {
      true: "opacity-50 cursor-not-allowed",
    },
  },
  defaultVariants: {
    size: "md",
    intent: "primary",
  },
});

export type InputCvaProps = VariantProps<typeof inputCva>;
export type InputPasswordCvaProps = VariantProps<typeof inputPasswordCva>;
export type ButtonCvaProps = VariantProps<typeof buttonCva>;
