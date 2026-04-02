import { timingSafeEqual } from "node:crypto";
import NextAuth, { type NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";

function normalizeString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeEmail(value: unknown) {
  return normalizeString(value).toLowerCase();
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return timingSafeEqual(leftBuffer, rightBuffer);
}

function getAuthSecret() {
  if (process.env.AUTH_SECRET) {
    return process.env.AUTH_SECRET;
  }

  if (process.env.NEXTAUTH_SECRET) {
    return process.env.NEXTAUTH_SECRET;
  }

  // Avoid crashing local development before env vars are wired up.
  if (process.env.NODE_ENV !== "production") {
    return "dev-only-insecure-auth-secret";
  }

  return undefined;
}

const providers = [
  Credentials({
    name: "Admin credentials",
    credentials: {
      email: {
        label: "Email",
        type: "email",
        placeholder: "admin@example.com",
      },
      password: {
        label: "Password",
        type: "password",
      },
    },
    async authorize(credentials) {
      const email = normalizeEmail(credentials.email);
      const password = normalizeString(credentials.password);
      const adminEmail = normalizeEmail(process.env.AUTH_ADMIN_EMAIL);
      const adminPassword = process.env.AUTH_ADMIN_PASSWORD ?? "";

      if (!email || !password || !adminEmail || !adminPassword) {
        return null;
      }

      if (!safeEqual(email, adminEmail) || !safeEqual(password, adminPassword)) {
        return null;
      }

      return {
        id: "admin",
        name: "Admin",
        email: adminEmail,
      };
    },
  }),
];

export const authConfig = {
  secret: getAuthSecret(),
  trustHost: true,
  basePath: "/api/auth",
  providers,
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    authorized({ request, auth }) {
      const isProtectedRoute =
        request.nextUrl.pathname.startsWith("/driver-licenses") ||
        request.nextUrl.pathname.startsWith("/customers");

      if (!isProtectedRoute) {
        return true;
      }

      return !!auth;
    },
  },
} satisfies NextAuthConfig;

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
