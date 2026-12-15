import { createFileRoute } from "@tanstack/react-router";
import Schedule from "@/pages/Schedule";

export const Route = createFileRoute("/_authenticated/schedule")({
  component: () => {
    return <Schedule />;
  },
});
