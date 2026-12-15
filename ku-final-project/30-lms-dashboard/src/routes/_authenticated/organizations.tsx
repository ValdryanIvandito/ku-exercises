import { createFileRoute } from "@tanstack/react-router";
import Organization from "@/pages/Organizations";

export const Route = createFileRoute("/_authenticated/organizations")({
  component: () => {
    return <Organization />;
  },
});
