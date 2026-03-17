import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { LoginForm } from "@/components/admin/login-form";

export default async function AdminLoginPage() {
  const isAuthenticated = await verifySession();
  if (isAuthenticated) redirect("/admin/dashboard");

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-stone-900">ניהול המסעדה</h1>
          <p className="text-sm text-stone-500">הזן סיסמת מנהל כדי להתחבר</p>
        </div>
        <div className="bg-white rounded-xl border border-stone-200 p-6">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
