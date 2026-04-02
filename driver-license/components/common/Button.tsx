import Link, { type LinkProps } from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "xs" | "sm" | "md" | "md-tight" | "icon" | "icon-sm";

type ButtonBaseProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
};

type ButtonAsButtonProps = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonAsLinkProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> &
  LinkProps & {
    href: LinkProps["href"];
  };

function isLinkButton(
  props: ButtonAsButtonProps | ButtonAsLinkProps
): props is ButtonAsLinkProps {
  return "href" in props;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200",
  outline:
    "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900",
  ghost:
    "bg-transparent text-zinc-600 shadow-none hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100",
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: "rounded-lg px-3 py-2 text-xs",
  sm: "rounded-xl px-3 py-2 text-sm",
  md: "rounded-2xl px-4 py-3 text-sm",
  "md-tight": "rounded-2xl px-4 py-2 text-sm",
  icon: "h-10 w-10 rounded-full p-0",
  "icon-sm": "h-9 w-9 rounded-lg p-0",
};

function getButtonClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
  className?: string
) {
  return cn(
    "inline-flex items-center justify-center font-medium shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className
  );
}

export function Button(props: ButtonAsButtonProps | ButtonAsLinkProps) {
  if (isLinkButton(props)) {
    const {
      children,
      className,
      variant = "outline",
      size = "md",
      fullWidth = false,
      ...linkProps
    } = props;

    return (
      <Link
        {...linkProps}
        className={getButtonClassName(variant, size, fullWidth, className)}
      >
        {children}
      </Link>
    );
  }

  const {
    children,
    className,
    variant = "outline",
    size = "md",
    fullWidth = false,
    ...buttonProps
  } = props;

  return (
    <button
      {...buttonProps}
      className={getButtonClassName(variant, size, fullWidth, className)}
    >
      {children}
    </button>
  );
}
