import { useEffect } from "react";
import { useRouter } from "next/router";

export default function CallbackPage() {
  const router = useRouter();

  useEffect(() => {
    void router.replace("/customers");
  }, [router]);

  return null;
}
