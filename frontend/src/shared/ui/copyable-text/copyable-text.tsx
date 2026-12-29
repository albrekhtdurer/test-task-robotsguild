import clsx from "clsx";
import { useClipboard } from "@reactuses/core";
import styles from "./copyable-text.module.scss";
import { Copy } from "@/assets/icons";
import { useEffect, useState } from "react";

export interface CopyableTextProps {
  text: string;
  className?: string;
  label?: string;
}

export function CopyableText({ text, className, label }: CopyableTextProps) {
  const [, copy] = useClipboard({ read: false });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await copy(text);
      setCopied(true);
    } catch {
      return;
    }
  };

  return (
    <article>
      {label && <h2 className={styles.label}>{label}</h2>}
      <p className={clsx(styles.text, className ?? "")}>
        {text}
        <button
          className={styles.btn}
          aria-label="Скопировать текст"
          onClick={handleCopy}
        >
          <Copy
            aria-hidden="true"
            focusable="false"
            height="24px"
            width="24px"
          ></Copy>
        </button>
        <span
          aria-hidden="true"
          className={clsx(styles.popover, copied && styles.visible)}
        >
          Текст скопирован!
        </span>
        <span role="status" aria-live="polite" className="visually-hidden">
          {copied ? "Текст скопирован!" : ""}
        </span>
      </p>
    </article>
  );
}
