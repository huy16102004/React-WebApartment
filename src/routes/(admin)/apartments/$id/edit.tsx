import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(admin)/apartments/$id/edit')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(admin)/apartments/id/edit"!</div>
}
