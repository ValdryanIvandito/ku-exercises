import React, { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/utils/firebase/initializeApp";
import { getAuthErrorMessage } from "@/utils/firebase/getAuthErrorMessage";
import LoginForm from "./components/LoginForm";
import Banner from "./components/Banner";

const Login = () => {
  const [error, setError] = useState<string>("");
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    try {
      setIsPending(true);
      await signInWithEmailAndPassword(auth, email, password);
      navigate({ to: "/students", replace: true });
    } catch (error: unknown) {
      setError(getAuthErrorMessage(error));
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div className="flex min-h-dvh w-full items-center justify-center">
        <LoginForm
          handleSubmit={handleSubmit}
          error={error}
          isPending={isPending}
          clearError={() => setError("")}
        />
      </div>

      <div className="hidden min-h-dvh w-full p-5 xl:flex xl:items-center xl:justify-center">
        <Banner />
      </div>
    </div>
  );
};

export default Login;
