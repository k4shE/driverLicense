"use client";

import { useId, useState } from "react";
import { Button } from "@/components/common/Button";

type PasswordFieldProps = {
  name: string;
  label: string;
  placeholder?: string;
  autoComplete?: string;
  value: string;
  onChange: (value: string) => void;
};

export function PasswordField({
  name,
  label,
  placeholder,
  autoComplete,
  value,
  onChange,
}: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);
  const inputId = useId();

  return (
    <label className="block space-y-2" htmlFor={inputId}>
      <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
        {label}
      </span>
      <div className="relative">
        <input
          id={inputId}
          name={name}
          type={isVisible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 pr-14 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          placeholder={placeholder}
        />
        <Button
          type="button"
          onClick={() => setIsVisible((current) => !current)}
          variant="ghost"
          size="icon-sm"
          className="absolute inset-y-0 right-3 my-auto text-zinc-600 dark:text-zinc-300"
          aria-label={isVisible ? "Нууц үгийг нуух" : "Нууц үгийг харуулах"}
          aria-pressed={isVisible}
        >
          {isVisible ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M3 3l18 18" />
              <path d="M10.6 10.7a3 3 0 0 0 4.2 4.2" />
              <path d="M9.4 5.5A10.7 10.7 0 0 1 12 5.2c5 0 9.3 3 10.8 6.8a11.8 11.8 0 0 1-3.1 4.4" />
              <path d="M6.2 6.3A11.8 11.8 0 0 0 1.2 12c.8 2.1 2.3 3.9 4.2 5.1" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M1.2 12C2.9 7.7 7 5 12 5s9.1 2.7 10.8 7c-1.7 4.3-5.8 7-10.8 7S2.9 16.3 1.2 12Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </Button>
      </div>
    </label>
  );
}
