import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { LoginPanel } from "@/app/_components/login/login-panel";

type LoginPageProps = { searchParams: Promise<{ error?: string }> };

export default async function LoginPage({ searchParams }: LoginPageProps) {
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
      <LoginPanel hasError={Boolean(error)} />
    </main>
  );
}
