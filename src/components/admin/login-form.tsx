"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminLogin } from "@/actions/admin/auth.actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const result = await adminLogin({
      password: formData.get("password") as string,
    });

    setLoading(false);

    if (result.success) {
      router.push("/admin/dashboard");
    } else {
      setError(result.error);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-sm">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3">
          {error}
        </div>
      )}

      <Input
        id="password"
        name="password"
        type="password"
        label="סיסמה"
        placeholder="הזן סיסמת מנהל"
        required
      />

      <Button type="submit" size="lg" className="w-full" loading={loading}>
        כניסה
      </Button>
    </form>
  );
}
