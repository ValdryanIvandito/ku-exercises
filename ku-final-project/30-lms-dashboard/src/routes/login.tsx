import { createFileRoute, redirect } from "@tanstack/react-router";
import { waitAuthUser } from "@/services/firebaseAuth/waitAuthUser";
import Login from "@/pages/Login";

export const Route = createFileRoute("/login")({
  beforeLoad: async () => {
    const authUser = await waitAuthUser();
    if (authUser) throw redirect({ to: "/students" });
  },
  component: () => {
    return <Login />;
  },
});
