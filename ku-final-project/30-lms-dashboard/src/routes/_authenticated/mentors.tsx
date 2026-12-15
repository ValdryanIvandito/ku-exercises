import { createFileRoute } from "@tanstack/react-router";
import Mentors from "@/pages/Mentors";

export const Route = createFileRoute("/_authenticated/mentors")({
  component: () => {
    return <Mentors />;
  },
});
