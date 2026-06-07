"use client";

import { MailCheck } from "lucide-react";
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
import { type AuthFormState, signUp } from "@/lib/auth/actions";

export function SignupForm() {
  const [state, formAction, pending] = useActionState<AuthFormState, FormData>(
    signUp,
    null,
  );

  if (state && "needsEmailConfirmation" in state) {
    return (
      <Card className="mx-auto max-w-md space-y-4 p-6 text-center sm:p-8">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand">
          <MailCheck className="size-6" aria-hidden />
        </span>
        <h1 className="text-2xl font-semibold tracking-tight">
          Check your email
        </h1>
        <p className="text-sm leading-6 text-muted-foreground">
          We sent a confirmation link to finish creating your account. After you
          confirm, sign in to start trading with fake money.
        </p>
        <Button asChild className="w-full">
          <Link href="/login">Back to sign in</Link>
        </Button>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-md space-y-6 p-6 sm:p-8">
      <div className="space-y-3">
        <BrandMark />
        <h1 className="text-2xl font-semibold tracking-tight">
          Create your account
        </h1>
        <p className="text-sm text-muted-foreground">
          Start with $1,000.00 in fake money to collect Yes or No shares.
        </p>
      </div>

      <form action={formAction} className="space-y-4">
        {state && "error" in state ? <AuthError message={state.error} /> : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <AuthField>
            <AuthLabel htmlFor="first_name">First name</AuthLabel>
            <AuthInput
              id="first_name"
              name="first_name"
              autoComplete="given-name"
              required
            />
          </AuthField>

          <AuthField>
            <AuthLabel htmlFor="last_name">Last name</AuthLabel>
            <AuthInput
              id="last_name"
              name="last_name"
              autoComplete="family-name"
              required
            />
          </AuthField>
        </div>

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
            autoComplete="new-password"
            minLength={6}
            required
          />
        </AuthField>

        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <FakeMoneyNote className="w-full justify-center" />

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </Card>
  );
}
