import clsx from "clsx";
import styles from "./textarea.module.scss";
import { useId } from "react";

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
  classNameError?: string;
  hint?: string;
  error?: string;
  label?: string;
  ref?: React.Ref<HTMLTextAreaElement>;
}

export function TextArea({
  className,
  classNameError,
  hint,
  error,
  id,
  label,
  ref,
  ...rest
}: TextAreaProps) {
  const generatedId = useId();
  const textAreaId = id ?? generatedId;

  const errorId = `${textAreaId}-error`;
  const hintId = `${textAreaId}-hint`;

  return (
    <div className={clsx(styles.container, error ? classNameError : "")}>
      {label && (
        <label className={styles.label} htmlFor={textAreaId}>
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        aria-invalid={error ? true : undefined}
        aria-describedby={clsx(error && errorId, hint && hintId) || undefined}
        className={clsx(styles.textarea, className || "")}
        id={textAreaId}
        {...rest}
      />
      {hint && (
        <p className={styles.hint} id={hintId}>
          {hint}
        </p>
      )}
      {error && (
        <p className={styles.error} id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
