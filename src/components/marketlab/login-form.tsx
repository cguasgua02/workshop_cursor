"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  AuthError,
  AuthField,
  AuthInput,
  AuthLabel,
} from "@/components/marketlab/auth-form-fields";
import { BrandMark } from "@/components/marketlab/brand-mark";
import { FakeMoneyNote } from "@/components/marketlab/fake-money-note";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { type AuthFormState, signIn } from "@/lib/auth/actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<AuthFormState, FormData>(
    signIn,
    null,
  );

  return (
    <Card className="mx-auto max-w-md space-y-6 p-6 sm:p-8">
      <div className="space-y-3">
        <BrandMark />
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="text-sm text-muted-foreground">
          Sign in to browse fictional Yes/No markets using fake money.
        </p>
      </div>

      <form action={formAction} className="space-y-4">
        {state && "error" in state ? <AuthError message={state.error} /> : null}

        <AuthField>
          <AuthLabel htmlFor="email">Email</AuthLabel>
          <AuthInput
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </AuthField>

        <AuthField>
          <AuthLabel htmlFor="password">Password</AuthLabel>
          <AuthInput
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </AuthField>

        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      <FakeMoneyNote className="w-full justify-center" />

      <p className="text-center text-sm text-muted-foreground">
        Need an account?{" "}
        <Link
          href="/signup"
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </Card>
  );
}
