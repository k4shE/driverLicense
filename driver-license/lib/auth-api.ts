"use client";

import { getSession, signIn, signOut } from "next-auth/react";
import { extractErrorMessage } from "@/lib/utils";

type LoginOptions = {
  email: string;
  password: string;
  redirectTo: string;
};

export async function loginWithCredentials({
  email,
  password,
  redirectTo,
}: LoginOptions) {
  const result = await signIn("credentials", {
    email,
    password,
    redirect: false,
    redirectTo,
  });

  if (!result) {
    throw new Error("Нэвтрэх үед алдаа гарлаа.");
  }

  if (result.error) {
    if (result.error === "CredentialsSignin") {
      throw new Error("Имэйл эсвэл нууц үг буруу байна.");
    }

    throw new Error(result.error);
  }

  return result.url ?? redirectTo;
}

export async function logout(redirectTo = "/logged-out") {
  await signOut({
    redirect: true,
    redirectTo,
  });
}

export async function getClientSession() {
  try {
    return await getSession();
  } catch (error) {
    throw new Error(extractErrorMessage(error, "Session шалгаж чадсангүй."));
  }
}
