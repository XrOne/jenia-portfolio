import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { TRPCClientError } from "@trpc/client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase client
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

type UseAuthOptions = {
  redirectOnUnauthenticated?: boolean;
  redirectPath?: string;
};

export function useAuth(options?: UseAuthOptions) {
  const { redirectOnUnauthenticated = false, redirectPath = getLoginUrl() } =
    options ?? {};
  const utils = trpc.useUtils();
  const [supabaseUser, setSupabaseUser] = useState<any>(null);
  const [isSyncing, setIsSyncing] = useState(true);

  // Check Supabase session
  useEffect(() => {
    const syncSessionWithServer = async (session: any) => {
      try {
        console.log("[Auth] Syncing session with server...");
        const syncResponse = await fetch('/api/auth/supabase-sync', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            access_token: session.access_token,
          }),
        });

        if (!syncResponse.ok) {
          throw new Error('Failed to sync session with server');
        }

        const data = await syncResponse.json();
        console.log("[Auth] Session synced with server", data);

        // Invalidate tRPC auth state to force re-fetch
        utils.auth.me.invalidate();
        return true;
      } catch (error) {
        console.error("[Auth] Sync failed:", error);
        return false;
      }
    };

    const initAuth = async () => {
      setIsSyncing(true);
      const { data: { session } } = await supabase.auth.getSession();

      if (session?.user) {
        const success = await syncSessionWithServer(session);
        if (success) {
          setSupabaseUser({
            email: session.user.email,
            name: session.user.user_metadata?.name || session.user.email,
            role: 'admin',
          });
        }
      }
      setIsSyncing(false);
    };

    initAuth();

    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        setIsSyncing(true);
        const success = await syncSessionWithServer(session);
        if (success) {
          setSupabaseUser({
            email: session.user.email,
            name: session.user.user_metadata?.name || session.user.email,
            role: 'admin',
          });
        }
        setIsSyncing(false);
      } else {
        setSupabaseUser(null);
      }
    });

    return () => authListener.subscription.unsubscribe();
  }, [utils]);

  const meQuery = trpc.auth.me.useQuery(undefined, {
    retry: false,
    refetchOnWindowFocus: false,
  });

  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: () => {
      utils.auth.me.setData(undefined, null);
    },
  });

  const logout = useCallback(async () => {
    try {
      await logoutMutation.mutateAsync();
    } catch (error: unknown) {
      if (
        error instanceof TRPCClientError &&
        error.data?.code === "UNAUTHORIZED"
      ) {
        return;
      }
      throw error;
    } finally {
      utils.auth.me.setData(undefined, null);
      await utils.auth.me.invalidate();
    }
  }, [logoutMutation, utils]);

  const state = useMemo(() => {
    // Use tRPC user if available, otherwise fallback to Supabase user
    const currentUser = meQuery.data ?? supabaseUser;

    localStorage.setItem(
      "manus-runtime-user-info",
      JSON.stringify(currentUser)
    );
    return {
      user: currentUser,
      loading: meQuery.isLoading || logoutMutation.isPending || isSyncing,
      error: meQuery.error ?? logoutMutation.error ?? null,
      isAuthenticated: Boolean(currentUser),
    };
  }, [
    meQuery.data,
    meQuery.error,
    meQuery.isLoading,
    logoutMutation.error,
    logoutMutation.isPending,
    supabaseUser,
    isSyncing,
  ]);

  useEffect(() => {
    if (!redirectOnUnauthenticated) return;
    if (meQuery.isLoading || logoutMutation.isPending || isSyncing) return;
    if (state.user) return;
    if (typeof window === "undefined") return;
    if (window.location.pathname === redirectPath) return;

    window.location.href = redirectPath
  }, [
    redirectOnUnauthenticated,
    redirectPath,
    logoutMutation.isPending,
    meQuery.isLoading,
    state.user,
    isSyncing,
  ]);

  return {
    ...state,
    refresh: () => meQuery.refetch(),
    logout,
  };
}
