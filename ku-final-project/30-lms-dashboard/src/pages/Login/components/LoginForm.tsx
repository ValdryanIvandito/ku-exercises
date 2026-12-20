import React from "react";
import { Form } from "radix-ui";
import Input from "@/components/Input";
import InputPassword from "@/components/InputPassword";
import Button from "@/components/Button";
import iconWarning from "@/assets/images/icon-warning.svg";

interface LoginForm {
  handleSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void;
  error: string;
  isPending: boolean;
  clearError: () => void;
}

const LoginForm = ({
  handleSubmit,
  error,
  isPending,

  clearError,
}: LoginForm) => {
  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <div className="border-color-bdr-default w-80 rounded-xl border p-6 shadow-xs md:w-100">
        <h2 className="text-heading-h3 md:text-heading-h2 mb-8 text-center">
          Sign In
        </h2>

        <Form.Root
          className="FormRoot"
          onSubmit={handleSubmit}
          onChange={clearError}
        >
          <Form.Field className="FormField" name="email">
            <div className="text-body-sm-md md:text-label-compact mb-3.5 flex flex-col gap-3.5">
              <Form.Label className="FormLabel block">Email</Form.Label>

              <Form.Message
                className="FormMessage text-color-txt-danger block"
                match="valueMissing"
              >
                Please enter your email
              </Form.Message>

              <Form.Message
                className="FormMessage text-color-txt-danger block"
                match="typeMismatch"
              >
                Please provide a valid email
              </Form.Message>
            </div>

            <Form.Control asChild>
              <Input
                type="email"
                placeholder="Enter your email"
                required
                intent={error ? "error" : "default"}
                disabled={isPending}
              />
            </Form.Control>
          </Form.Field>

          <Form.Field className="FormField mb-5" name="password">
            <div className="text-body-sm-md md:text-label-compact mt-5 mb-2.5 flex flex-col gap-3.5">
              <Form.Label className="FormLabel">Password</Form.Label>

              <Form.Message
                className="FormMessage text-color-txt-danger"
                match="valueMissing"
              >
                Please enter a password
              </Form.Message>
            </div>
            <Form.Control asChild>
              <InputPassword
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                intent={error ? "error" : "default"}
                disabled={isPending}
              />
            </Form.Control>
          </Form.Field>
          <Form.Submit asChild>
            <Button className="w-full" disabled={isPending}>
              Sign In
            </Button>
          </Form.Submit>
        </Form.Root>
      </div>

      {error && (
        <div className="border-color-bdr-default bg-color-bg-surface flex w-80 items-center justify-center gap-4 rounded-xl border p-4 md:w-100">
          <img src={iconWarning} alt="Warning Icon" width={24} height={24} />
          <p className="text-color-txt-danger text-body-sm-md">{error}</p>
        </div>
      )}
    </div>
  );
};

export default LoginForm;
