import { createFileRoute, redirect } from "@tanstack/react-router";
import { waitAuthUser } from "@/services/firebaseAuth/waitAuthUser";
import { Layout } from "@/layout";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async () => {
    const authUser = await waitAuthUser();
    if (!authUser) throw redirect({ to: "/login" });
  },
  component: () => {
    return <Layout role="Admin" />;
  },
});
