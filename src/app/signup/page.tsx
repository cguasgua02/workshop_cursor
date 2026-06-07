import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { PageShell } from "@/components/marketlab/page-shell";
import { SignupForm } from "@/components/marketlab/signup-form";
import { getAuthHeaderState } from "@/lib/auth/queries";

export const metadata: Metadata = {
  title: "Sign up | MarketLab",
  description: "Create a MarketLab account with fake money.",
};

export default async function SignupPage() {
  const auth = await getAuthHeaderState();

  if (auth.kind === "signed_in") {
    redirect("/markets");
  }

  return (
    <PageShell currentPath="/signup">
      <SignupForm />
    </PageShell>
  );
}
