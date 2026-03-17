"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { adminLogout } from "@/actions/admin/auth.actions";
import { useState } from "react";

const links = [
  { href: "/admin/dashboard", label: "הזמנות", icon: "📋" },
  { href: "/admin/dishes", label: "מנות", icon: "🍽️" },
  { href: "/admin/categories", label: "קטגוריות", icon: "📁" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await adminLogout();
    router.push("/admin/login");
  }

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 bg-white rounded-lg p-2 shadow-md border border-stone-200"
      >
        <svg className="h-6 w-6 text-stone-700" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/30"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:static inset-y-0 right-0 z-40 w-64 bg-white border-l border-stone-200 flex flex-col transition-transform duration-200",
          mobileOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        )}
      >
        <div className="p-6 border-b border-stone-200">
          <h1 className="text-lg font-bold text-stone-900">ניהול המסעדה</h1>
          <p className="text-xs text-stone-500">פאנל אדמין</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                pathname === link.href
                  ? "bg-orange-50 text-orange-700"
                  : "text-stone-600 hover:bg-stone-50"
              )}
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-stone-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-stone-600 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <span>🚪</span>
            <span>התנתקות</span>
          </button>
        </div>
      </aside>
    </>
  );
}
