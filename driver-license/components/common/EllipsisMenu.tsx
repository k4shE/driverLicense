"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Button } from "@/components/common/Button";

type EllipsisMenuProps = {
  label?: string;
  children: ReactNode;
};

export function EllipsisMenu({
  label = "More actions",
  children,
}: EllipsisMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label={label}
        size="icon"
      >
        <span aria-hidden="true" className="text-lg leading-none">
          …
        </span>
      </Button>
      {isOpen ? (
        <div className="absolute right-0 z-20 mt-2 min-w-40 rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
          {children}
        </div>
      ) : null}
    </div>
  );
}
