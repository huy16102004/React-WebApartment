import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(admin)/apartments/_components/form')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(admin)/apartments/form"!</div>
}
