import { createFileRoute, redirect } from '@tanstack/react-router'
import DashboardLayout from '@/components/dashboard/DashboardLayout'

export const Route = createFileRoute('/(admin)/dashboard')({
  beforeLoad: () => {
    const token = localStorage.getItem('token')
    if (!token) {
      throw redirect({ to: '/login' })
    }
  },
  component: () => <DashboardLayout />,
})
