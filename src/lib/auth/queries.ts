import { createServerSupabaseClient } from "@/lib/supabase/server";

export type UserProfile = {
  balance_cents: number;
  first_name: string;
  last_name: string;
};

export type AuthHeaderState =
  | { kind: "signed_out" }
  | {
      kind: "signed_in";
      email: string;
      profile: UserProfile | null;
    };

export async function getAuthHeaderState(): Promise<AuthHeaderState> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { kind: "signed_out" };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("balance_cents, first_name, last_name")
    .eq("id", user.id)
    .maybeSingle();

  return {
    kind: "signed_in",
    email: user.email ?? "",
    profile,
  };
}
