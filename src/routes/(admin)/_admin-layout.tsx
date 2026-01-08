import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";
import { getToken } from "@/lib/storage";
import { useSidebar } from "@/stores/sidebar-store";

export const Route = createFileRoute("/(admin)/_admin-layout")({
  beforeLoad: () => {
    const token = getToken();
    if (!token) {
      throw redirect({
        to: "/login",
      });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  const isOpen = useSidebar((state) => state.isOpen);

  return (
    <div className="flex flex-col h-screen bg-muted">
      <Header />
      <Sidebar />
      <div className="flex flex-1 overflow-hidden">
        {/* Main content - sẽ co lại khi sidebar mở */}
        <main
          className={`flex-1 transition-all duration-300 ease-in-out overflow-auto ${
            isOpen ? "ml-60" : "ml-0"
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
