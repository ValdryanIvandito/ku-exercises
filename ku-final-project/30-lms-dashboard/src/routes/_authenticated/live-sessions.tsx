import { createFileRoute } from "@tanstack/react-router";
import LiveSessions from "@/pages/LiveSessions";

export const Route = createFileRoute("/_authenticated/live-sessions")({
  component: () => {
    return <LiveSessions />;
  },
});
