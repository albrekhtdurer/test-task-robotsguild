import clsx from "clsx";
import styles from "./textarea.module.scss";

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
  classNameError?: string;
  hint?: string;
  isError?: boolean;
  label?: string;
}

export function TextArea({
  className,
  classNameError,
  hint,
  isError,
  id,
  label,
  ...rest
}: TextAreaProps) {
  return (
    <div className={clsx(isError ? classNameError : "")}>
      {label && (
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
      )}
      <textarea
        className={clsx(styles.textarea, className || "")}
        id={id}
        {...rest}
      />
      {hint && <p>{hint}</p>}
    </div>
  );
}
