import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { HeaderAuth } from "@/components/marketlab/header-auth";
import { LoginForm } from "@/components/marketlab/login-form";
import { SignupForm } from "@/components/marketlab/signup-form";
import { ThemeToggle } from "@/components/marketlab/theme-toggle";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

function readSource(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("auth UI exports", () => {
  it("exports header auth and auth form components", () => {
    expect(HeaderAuth).toBeTypeOf("function");
    expect(LoginForm).toBeTypeOf("function");
    expect(SignupForm).toBeTypeOf("function");
    expect(ThemeToggle).toBeTypeOf("function");
  });
});

describe("auth header presentation", () => {
  it("renders signed-out actions in the header auth component", () => {
    const source = readSource("components/marketlab/header-auth.tsx");

    expect(source).toContain('href="/login"');
    expect(source).toContain("Sign in");
    expect(source).toContain('href="/signup"');
    expect(source).toContain("Sign up");
  });

  it("renders signed-in balance and sign-out actions", () => {
    const source = readSource("components/marketlab/header-auth.tsx");

    expect(source).toContain("getBalanceLabel");
    expect(source).toContain("Balance setting up");
    expect(source).toContain("action={signOut}");
    expect(source).toContain("Sign out");
  });
});

describe("auth form behavior", () => {
  it("passes profile names through signup metadata", () => {
    const source = readSource("lib/auth/actions.ts");

    expect(source).toContain("first_name: firstName");
    expect(source).toContain("last_name: lastName");
  });

  it("shows a check-your-email state after signup without a session", () => {
    const signupForm = readSource("components/marketlab/signup-form.tsx");
    const actions = readSource("lib/auth/actions.ts");

    expect(actions).toContain("needsEmailConfirmation: true");
    expect(signupForm).toContain("Check your email");
  });

  it("keeps the theme toggle in the header", () => {
    const header = readSource("components/marketlab/header.tsx");

    expect(header).toContain("ThemeToggle");
  });

  it("does not expose balance editing in the UI", () => {
    const sources = [
      readSource("components/marketlab/header-auth.tsx"),
      readSource("components/marketlab/login-form.tsx"),
      readSource("components/marketlab/signup-form.tsx"),
    ];

    for (const source of sources) {
      expect(source).not.toContain("balance_cents");
      expect(source).not.toMatch(/name="balance/i);
    }
  });
});
