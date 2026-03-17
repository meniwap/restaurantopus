"use server";

import { loginSchema } from "@/schemas/auth.schema";
import { createSession, deleteSession, verifySession } from "@/lib/auth";
import type { ActionResult } from "@/types";

export async function adminLogin(input: unknown): Promise<ActionResult> {
  try {
    const parsed = loginSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: "סיסמה נדרשת" };
    }

    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword || parsed.data.password !== adminPassword) {
      return { success: false, error: "סיסמה שגויה" };
    }

    await createSession();
    return { success: true, data: undefined };
  } catch {
    return { success: false, error: "שגיאת התחברות" };
  }
}

export async function adminLogout(): Promise<void> {
  await deleteSession();
}

export async function getSession(): Promise<boolean> {
  return verifySession();
}
