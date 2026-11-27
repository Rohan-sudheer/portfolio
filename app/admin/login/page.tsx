import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Admin login", robots: { index: false } };

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="admin-shell admin-center">
      <div className="admin-card login-card">
        <p className="eyebrow">Admin</p>
        <h1 className="admin-title">Sign in</h1>
        <p className="muted small">Manage the projects shown on your portfolio.</p>
        <LoginForm />
        <Link href="/" className="admin-back">← Back to site</Link>
      </div>
    </main>
  );
}
