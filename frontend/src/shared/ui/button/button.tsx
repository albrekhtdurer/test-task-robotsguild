import clsx from "clsx";
import React from "react";
import styles from "./button.module.scss";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  type = "button",
  children,
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      {...rest}
      className={clsx(
        styles.btn,
        styles[variant],
        styles[size],
        disabled ? styles.disabled : "",
        className ?? "",
      )}
    >
      {children}
    </button>
  );
}
