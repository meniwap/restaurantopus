import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/cart-context";

export const metadata: Metadata = {
  title: "La Cucina - הזמנה אונליין",
  description: "מסעדה איטלקית אותנטית - הזמינו אונליין",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className="min-h-screen bg-[#fafaf9] antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
