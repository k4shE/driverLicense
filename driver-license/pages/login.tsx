import type { GetServerSideProps } from "next";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { auth } from "@/auth";
import { PasswordField } from "@/components/auth/PasswordField";
import { Button } from "@/components/common/Button";
import { loginWithCredentials } from "@/lib/auth-api";
import { getSingleQueryValue } from "@/lib/utils";

const DEFAULT_CALLBACK_URL = "/customers";

type LoginPageProps = {
  session: null;
  hasAdminCredentials: boolean;
  defaultEmail: string;
};

function getErrorMessage(error?: string) {
  switch (error) {
    case "CredentialsSignin":
      return "Имэйл эсвэл нууц үг буруу байна.";
    default:
      return error ? "Нэвтрэх үед алдаа гарлаа." : null;
  }
}

export default function LoginPage({
  hasAdminCredentials,
  defaultEmail,
}: LoginPageProps) {
  const router = useRouter();
  const callbackUrl =
    getSingleQueryValue(router.query.callbackUrl) || DEFAULT_CALLBACK_URL;
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(
    getErrorMessage(getSingleQueryValue(router.query.error))
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setErrorMessage(getErrorMessage(getSingleQueryValue(router.query.error)));
  }, [router.query.error]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!hasAdminCredentials || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const destination = await loginWithCredentials({
        email,
        password,
        redirectTo: callbackUrl,
      });

      await router.replace(destination);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Алдаа гарлаа.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-10 text-zinc-900 dark:bg-black dark:text-zinc-50 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-5xl gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(420px,0.85fr)] lg:items-center">
        <section className="space-y-6">
          <div className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            Customer Admin
          </div>
          <div className="space-y-4">
            <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Customer админ хэсэгт нэвтрэх
            </h1>
            <p className="max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Энэ хэсэг нь хамгаалалттай. Нэвтэрсний дараа customer жагсаалт,
              хайлт, дэлгэрэнгүй мэдээлэл болон `isForceSkip` тохиргоо
              нээгдэнэ.
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl shadow-zinc-200/40 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-black/20 sm:p-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">
              Admin нэвтрэлт
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Auth.js Credentials provider ашиглан орчны хувьсагчаар
              тохируулсан админ эрхээр нэвтэрнэ.
            </p>
          </div>

          {!hasAdminCredentials ? (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-100">
              Орчны хувьсагч дутуу байна. `.env.local` файлд
              `AUTH_ADMIN_EMAIL` болон `AUTH_ADMIN_PASSWORD` утгуудыг нэмнэ үү.
            </div>
          ) : null}

          {errorMessage ? (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
              {errorMessage}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                Имэйл
              </span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                placeholder="admin@example.com"
              />
            </label>

            <PasswordField
              name="password"
              label="Нууц үг"
              autoComplete="current-password"
              placeholder="Нууц үг"
              value={password}
              onChange={setPassword}
            />

            <Button
              type="submit"
              disabled={!hasAdminCredentials || isSubmitting}
              variant="primary"
              fullWidth
            >
              {isSubmitting ? "Нэвтэрч байна..." : "Нэвтрэх"}
            </Button>
          </form>
        </section>
      </div>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps<LoginPageProps> = async (
  context
) => {
  const session = await auth(context);
  const callbackUrl =
    getSingleQueryValue(context.query.callbackUrl) || DEFAULT_CALLBACK_URL;

  if (session) {
    return {
      redirect: {
        destination: callbackUrl,
        permanent: false,
      },
    };
  }

  return {
    props: {
      session: null,
      hasAdminCredentials: Boolean(
        process.env.AUTH_ADMIN_EMAIL && process.env.AUTH_ADMIN_PASSWORD
      ),
      defaultEmail:
        process.env.NODE_ENV === "development"
          ? process.env.AUTH_ADMIN_EMAIL ?? ""
          : "",
    },
  };
};
