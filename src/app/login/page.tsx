import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/marketlab/login-form";
import { PageShell } from "@/components/marketlab/page-shell";
import { getAuthHeaderState } from "@/lib/auth/queries";

export const metadata: Metadata = {
  title: "Sign in | MarketLab",
  description: "Sign in to MarketLab with fake money.",
};

export default async function LoginPage() {
  const auth = await getAuthHeaderState();

  if (auth.kind === "signed_in") {
    redirect("/markets");
  }

  return (
    <PageShell currentPath="/login">
      <LoginForm />
    </PageShell>
  );
}
