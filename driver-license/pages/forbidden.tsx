import { Button } from "@/components/common/Button";

export default function ForbiddenPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="w-full max-w-lg rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
        <h1 className="text-3xl font-semibold tracking-tight">Forbidden</h1>
        <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          Энэ хуудсанд хандах эрх хүрэлцэхгүй байна.
        </p>
        <div className="mt-6 flex justify-center">
          <Button href="/customers">
            Customer руу буцах
          </Button>
        </div>
      </div>
    </div>
  );
}
