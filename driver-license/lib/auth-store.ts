import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Session } from "next-auth";

type AuthUser = {
  name?: string | null;
  email?: string | null;
};

type AuthState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  hasHydrated: boolean;
  syncSession: (session: Session | null) => void;
  clearSession: () => void;
  setHasHydrated: (hasHydrated: boolean) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      hasHydrated: false,
      syncSession: (session) =>
        set({
          user: session?.user
            ? {
                name: session.user.name ?? null,
                email: session.user.email ?? null,
              }
            : null,
          isAuthenticated: Boolean(session),
        }),
      clearSession: () =>
        set({
          user: null,
          isAuthenticated: false,
        }),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: "driver-license-auth",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
