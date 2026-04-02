import { useEffect, type ComponentType } from "react";
import type {
  GetServerSideProps,
  GetServerSidePropsContext,
  GetServerSidePropsResult,
} from "next";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import type { Session } from "next-auth";
import { auth } from "@/auth";

type BasePageProps = {
  session: Session | null;
};

type WithAuthOptions<P> = {
  allowUnauthenticated?: boolean;
  redirectAuthenticatedTo?: string;
  getServerSideProps?: (
    context: GetServerSidePropsContext,
    session: Session | null
  ) => Promise<GetServerSidePropsResult<P>> | GetServerSidePropsResult<P>;
};

function getLoginRedirectDestination(resolvedUrl: string) {
  const searchParams = new URLSearchParams();
  searchParams.set("callbackUrl", resolvedUrl);
  return `/login?${searchParams.toString()}`;
}

export function withAuth<P extends object>(
  WrappedComponent: ComponentType<P>,
  options: Pick<
    WithAuthOptions<P>,
    "allowUnauthenticated" | "redirectAuthenticatedTo"
  > = {}
) {
  const {
    allowUnauthenticated = false,
    redirectAuthenticatedTo,
  } = options;

  return function WithAuthComponent(props: P) {
    const router = useRouter();
    const { status } = useSession();

    useEffect(() => {
      if (status === "loading") {
        return;
      }

      if (!allowUnauthenticated && status === "unauthenticated") {
        void router.replace(getLoginRedirectDestination(router.asPath));
        return;
      }

      if (redirectAuthenticatedTo && status === "authenticated") {
        void router.replace(redirectAuthenticatedTo);
      }
    }, [router, status]);

    if (!allowUnauthenticated && status === "loading") {
      return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-zinc-900 dark:border-zinc-100" />
            <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
              Нэвтрэлтийг шалгаж байна...
            </p>
          </div>
        </div>
      );
    }

    return <WrappedComponent {...props} />;
  };
}

export function withAuthServerSideProps<P extends Record<string, unknown>>(
  options: WithAuthOptions<P> = {}
): GetServerSideProps<P & BasePageProps> {
  const {
    allowUnauthenticated = false,
    redirectAuthenticatedTo,
    getServerSideProps,
  } = options;

  return async (context) => {
    const session = await auth(context);

    if (!allowUnauthenticated && !session) {
      return {
        redirect: {
          destination: getLoginRedirectDestination(context.resolvedUrl),
          permanent: false,
        },
      };
    }

    if (redirectAuthenticatedTo && session) {
      return {
        redirect: {
          destination: redirectAuthenticatedTo,
          permanent: false,
        },
      };
    }

    const result = getServerSideProps
      ? await getServerSideProps(context, session)
      : ({ props: {} } as GetServerSidePropsResult<P>);

    if ("redirect" in result || "notFound" in result) {
      return result;
    }

    const resolvedProps = await Promise.resolve(result.props);

    return {
      props: {
        ...resolvedProps,
        session,
      } as P & BasePageProps,
    };
  };
}
