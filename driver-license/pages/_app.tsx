import type { AppProps } from "next/app";
import { Geist_Mono, Noto_Sans } from "next/font/google";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "next-auth/react";
import { useEffect, useState } from "react";
import type { Session } from "next-auth";
import { ToastProvider } from "@/components/common/Toast";
import { useAuthStore } from "@/lib/auth-store";
import "@/styles/globals.css";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

type AppPageProps = {
  session?: Session | null;
};

function AuthStoreSync({ session }: { session?: Session | null }) {
  const syncSession = useAuthStore((state) => state.syncSession);

  useEffect(() => {
    syncSession(session ?? null);
  }, [session, syncSession]);

  return null;
}

export default function App({
  Component,
  pageProps,
}: AppProps<AppPageProps>) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <SessionProvider session={pageProps.session}>
      <QueryClientProvider client={queryClient}>
        <ToastProvider>
          <AuthStoreSync session={pageProps.session} />
          <div
            className={`${notoSans.variable} ${geistMono.variable} min-h-screen font-sans antialiased`}
          >
            <Component {...pageProps} />
          </div>
        </ToastProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}
