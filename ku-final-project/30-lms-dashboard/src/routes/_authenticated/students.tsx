import { createFileRoute } from "@tanstack/react-router";
import Students from "@/pages/Students";

export const Route = createFileRoute("/_authenticated/students")({
  component: () => {
    return <Students />;
  },
});
