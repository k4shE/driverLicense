type StatusSwitchProps = {
  checked: boolean;
  disabled?: boolean;
  ariaLabel: string;
  onToggle: () => void;
};

export function StatusSwitch({
  checked,
  disabled = false,
  ariaLabel,
  onToggle,
}: StatusSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={onToggle}
      disabled={disabled}
      className="relative inline-flex h-9 w-[4.5rem] items-center rounded-full border border-zinc-400 bg-zinc-800/85 px-1 transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900/90"
    >
      <span
        className={`pointer-events-none absolute inset-y-1 left-1 inline-flex h-7 w-7 items-center justify-center rounded-full border border-zinc-900 bg-white shadow-sm transition-all duration-200 ${
          checked ? "translate-x-8" : "translate-x-0"
        }`}
      />
      <span
        className={`pointer-events-none absolute inset-y-0 flex items-center text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-200 ${
          checked ? "left-3" : "right-3"
        }`}
      >
        {checked ? "ON" : "OFF"}
      </span>
    </button>
  );
}
