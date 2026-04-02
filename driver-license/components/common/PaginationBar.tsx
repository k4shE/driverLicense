import { Button } from "@/components/common/Button";

type PaginationBarProps = {
  page: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
};

export function PaginationBar({
  page,
  totalPages,
  onPageChange,
}: PaginationBarProps) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white/80 px-4 py-3 text-sm text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
      <span>
        Хуудас {page} / {totalPages}
      </span>
      <div className="flex gap-2">
        <Button
          type="button"
          onClick={() => onPageChange?.(Math.max(page - 1, 1))}
          disabled={page <= 1}
          size="sm"
          className="shadow-none"
        >
          Өмнөх
        </Button>
        <Button
          type="button"
          onClick={() => onPageChange?.(Math.min(page + 1, totalPages))}
          disabled={page >= totalPages}
          size="sm"
          className="shadow-none"
        >
          Дараах
        </Button>
      </div>
    </div>
  );
}
