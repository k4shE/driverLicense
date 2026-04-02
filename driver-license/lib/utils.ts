export function formatDisplayValue(
  value: string | number | null | undefined
) {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  return String(value);
}

export function getSingleQueryValue(
  value?: string | string[] | null
): string {
  if (Array.isArray(value)) {
    return value[0]?.trim() ?? "";
  }

  return typeof value === "string" ? value.trim() : "";
}

export function extractErrorMessage(
  error: unknown,
  fallbackMessage: string
): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return fallbackMessage;
}

export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}
