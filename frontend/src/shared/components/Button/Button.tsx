import type { MouseEvent, ReactNode } from "react";

import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "md" | "sm";

interface ButtonProps {
  children: ReactNode;
  type?: "button" | "submit";
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingLabel?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  title?: string;
}

export function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  loading = false,
  loadingLabel = "Salvando…",
  disabled = false,
  fullWidth = false,
  onClick,
  title,
}: ButtonProps) {
  const classNames = [styles.button, styles[variant], styles[size], fullWidth ? styles.fullWidth : ""]
    .join(" ")
    .trim();

  return (
    <button
      type={type}
      className={classNames}
      disabled={disabled || loading}
      onClick={onClick}
      title={title}
      aria-busy={loading}
    >
      {loading ? loadingLabel : children}
    </button>
  );
}
