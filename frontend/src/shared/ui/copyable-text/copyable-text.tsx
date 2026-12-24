import clsx from "clsx";
import { useClipboard } from "@reactuses/core";
import styles from "./copyable-text.module.scss";
import { Copy } from "@/assets/icons";
import { useEffect, useState } from "react";

export interface CopyableTextProps {
  text: string;
  className?: string;
}

export function CopyableText({ text, className }: CopyableTextProps) {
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
  );
}
