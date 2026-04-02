"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type ToastTone = "success" | "error" | "info";

type ToastItem = {
  id: number;
  message: string;
  tone: ToastTone;
};

type ToastContextValue = {
  showToast: (message: string, tone?: ToastTone) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    if (items.length === 0) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setItems((currentItems) => currentItems.slice(1));
    }, 3200);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [items]);

  const value = useMemo<ToastContextValue>(
    () => ({
      showToast(message, tone = "success") {
        setItems((currentItems) => [
          ...currentItems,
          {
            id: Date.now() + Math.random(),
            message,
            tone,
          },
        ]);
      },
    }),
    []
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:inset-x-6 sm:bottom-6">
        {items.map((item) => (
          <div
            key={item.id}
            className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border px-4 py-3 text-sm shadow-2xl backdrop-blur ${
              item.tone === "success"
                ? "border-emerald-500/25 bg-emerald-950/90 text-emerald-100"
                : item.tone === "error"
                  ? "border-red-500/25 bg-red-950/90 text-red-100"
                  : "border-zinc-500/25 bg-zinc-950/90 text-zinc-100"
            }`}
          >
            <span
              className={`mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                item.tone === "success"
                  ? "bg-emerald-400"
                  : item.tone === "error"
                    ? "bg-red-400"
                    : "bg-zinc-300"
              }`}
            />
            <p className="leading-6">{item.message}</p>
            <button
              type="button"
              onClick={() =>
                setItems((currentItems) =>
                  currentItems.filter((toastItem) => toastItem.id !== item.id)
                )
              }
              className="ml-auto inline-flex shrink-0 items-center justify-center rounded-full p-1 text-zinc-300 transition hover:bg-white/10 hover:text-white"
              aria-label="Toast хаах"
            >
              <span aria-hidden="true" className="text-base leading-none">
                ×
              </span>
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider.");
  }

  return context;
}
