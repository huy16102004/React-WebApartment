import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/(admin)/apartments/_components/delete-dialog',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(admin)/apartments/_components/delete-dialog"!</div>
}
