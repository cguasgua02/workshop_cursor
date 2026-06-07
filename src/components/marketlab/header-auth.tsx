import { Wallet } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/auth/actions";
import {
  getBalanceLabel,
  isMissingProfile,
  isSignedOut,
  shouldShowSignOut,
} from "@/lib/auth/header-auth-state";
import type { AuthHeaderState } from "@/lib/auth/queries";

export function HeaderAuth({ auth }: { auth: AuthHeaderState }) {
  if (isSignedOut(auth)) {
    return (
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm">
          <Link href="/login">Sign in</Link>
        </Button>
        <Button asChild size="sm">
          <Link href="/signup">Sign up</Link>
        </Button>
      </div>
    );
  }

  const balanceLabel = getBalanceLabel(auth);

  return (
    <div className="flex items-center gap-2">
      {balanceLabel ? (
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-2.5 py-1 text-sm font-medium tabular-nums text-foreground"
          title="Your fake-money balance"
        >
          <Wallet className="size-3.5 text-brand" aria-hidden />
          <span className="hidden text-muted-foreground sm:inline">
            Balance
          </span>
          {balanceLabel}
        </span>
      ) : isMissingProfile(auth) ? (
        <span className="text-sm text-muted-foreground">
          Balance setting up…
        </span>
      ) : null}
      {shouldShowSignOut(auth) ? (
        <form action={signOut}>
          <Button type="submit" variant="outline" size="sm">
            Sign out
          </Button>
        </form>
      ) : null}
    </div>
  );
}
