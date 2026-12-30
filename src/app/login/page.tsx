import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { LoginPanel } from "@/app/_components/login/login-panel";
import { isAdminEmail } from "@/server/better-auth/admin";
import { getSession } from "@/server/better-auth/server";

/** Pembatalan dan gangguan dari Google dibedakan dari akun yang memang ditolak. */
const getErrorMessage = (error: string | undefined) => {
  if (!error) return null;
  if (error === "access_denied") return "Login dibatalkan.";
  return error === "not_admin"
    ? "Akun ini tidak terdaftar sebagai admin."
    : "Login gagal. Coba lagi.";
};

type LoginPageProps = { searchParams: Promise<{ error?: string }> };

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await getSession();
  if (session && isAdminEmail(session.user.email)) redirect("/dashboard");
  const { error } = await searchParams;

  return (
    <main className="bg-mist-1 bg-grain relative flex min-h-svh items-center justify-center px-6 py-24">
      <div className="container-page absolute inset-x-0 top-10">
        <Link
          href="/"
          className="text-body text-primary hover:text-primary-hover inline-flex min-h-11 items-center gap-2 font-semibold"
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
          Kembali ke beranda
        </Link>
      </div>
      <LoginPanel error={getErrorMessage(error)} />
    </main>
  );
}
