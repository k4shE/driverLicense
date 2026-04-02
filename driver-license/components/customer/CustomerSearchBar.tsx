import { Button } from "@/components/common/Button";

type CustomerSearchBarProps = {
  value: string;
  resultLabel: string;
  isSubmitting?: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onClear: () => void;
};

export function CustomerSearchBar({
  value,
  resultLabel,
  isSubmitting = false,
  onChange,
  onSubmit,
  onClear,
}: CustomerSearchBarProps) {
  return (
    <div className="space-y-6 border-b border-zinc-200/80 pb-6 dark:border-zinc-800/80">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Үйлчлүүлэгч хайх
          </h2>
        </div>
        <div className="text-sm text-zinc-500 dark:text-zinc-400">
          {resultLabel}
        </div>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
        className="flex items-center gap-3"
      >
        <label className="block min-w-0 flex-1">
          <input
            name="q"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
            placeholder="Жишээ нь: УБ94061211, 99112233, DL-778899"
          />
        </label>

        <div className="flex shrink-0 gap-3">
          <Button
            type="submit"
            disabled={isSubmitting}
            variant="primary"
          >
            Хайх
          </Button>
          <Button
            type="button"
            onClick={onClear}
          >
            Цэвэрлэх
          </Button>
        </div>
      </form>
    </div>
  );
}
