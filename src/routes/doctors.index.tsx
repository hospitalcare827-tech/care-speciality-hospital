import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/doctors/")({
  beforeLoad: () => {
    throw redirect({ to: "/about", hash: "doctor", statusCode: 301 });
  },
});
