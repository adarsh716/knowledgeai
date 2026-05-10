"use client";

import { useEffect, useState } from "react";
import { User } from "@supabase/supabase-js";

const MOCK_MODE = process.env.NEXT_PUBLIC_MOCK_MODE === "true";
const MOCK_USER = { id: "mock-user-id", email: "demo@example.com" } as unknown as User;

export function useAuth() {
  const [user, setUser] = useState<User | null>(MOCK_MODE ? MOCK_USER : null);
  const [loading, setLoading] = useState(!MOCK_MODE);

  useEffect(() => {
    if (MOCK_MODE) return;

    let subscription: { unsubscribe: () => void } | null = null;

    import("@/lib/supabase/client").then(({ createClient }) => {
      const supabase = createClient();

      supabase.auth.getUser().then(({ data: { user } }) => {
        setUser(user);
        setLoading(false);
      });

      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
        setLoading(false);
      });

      subscription = data.subscription;
    });

    return () => subscription?.unsubscribe();
  }, []);

  const signOut = async () => {
    if (MOCK_MODE) return;
    const { createClient } = await import("@/lib/supabase/client");
    await createClient().auth.signOut();
  };

  return { user, loading, signOut };
}
