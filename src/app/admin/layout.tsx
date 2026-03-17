import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { AdminSidebar } from "@/components/layout/admin-sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isAuthenticated = await verifySession();

  // Allow the login page to render without auth
  // The layout wraps all admin pages including login
  // We'll check the path in a different way - just render children for login

  return (
    <div className="min-h-screen bg-[#fafaf9]">
      {isAuthenticated ? (
        <div className="flex min-h-screen">
          <AdminSidebar />
          <main className="flex-1 p-6 lg:p-8">{children}</main>
        </div>
      ) : (
        children
      )}
    </div>
  );
}
