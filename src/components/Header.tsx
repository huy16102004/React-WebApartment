import { useLocation } from '@tanstack/react-router'

export default function Header() {
  const location = useLocation()

  // Don't show header on admin routes
  if (
    location.pathname.startsWith('/(admin)') ||
    location.pathname.startsWith('/admin')
  ) {
    return null
  }

  return (
    <header className="p-4 text-white shadow bg-gradient-to-r from-emerald-600 to-teal-500">
      <h1 className="font-semibold tracking-wide">
        HomeHub - Apartment Management
      </h1>
    </header>
  )
}
