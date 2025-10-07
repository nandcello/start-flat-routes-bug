import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/some/other')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/some/other"!</div>
}
