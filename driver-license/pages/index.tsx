import type { GetServerSideProps } from "next";
import { auth } from "@/auth";

export default function HomePage() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await auth(context);

  return {
    redirect: {
      destination: session ? "/customers" : "/login",
      permanent: false,
    },
  };
};
