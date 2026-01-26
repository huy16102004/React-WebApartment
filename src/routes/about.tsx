import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: () => {
    return <div className="p-6">About page</div>;
  },
});
