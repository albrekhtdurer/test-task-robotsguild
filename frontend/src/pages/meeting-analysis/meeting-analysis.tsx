import { TextArea } from "@/shared/ui/textarea/textarea";
import styles from "./meeting-analysis.module.scss";
import { Button } from "@/shared/ui/button/button";
import { CopyableText } from "@/shared/ui/copyable-text";
import { isTextValid } from "./lib/isTextValid";
import { analyseMeeting } from "./api/analyze_meeting";
import { Loader } from "@/shared/ui/loader";
import { formatTasks } from "./lib/formatTasks";
import { useState } from "react";

export function MeetingAnalysis() {
  const [tasks, setTasks] = useState("");
  const [summary, setSummary] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [formError, setFormError] = useState("");
  const [apiError, setApiError] = useState("");

  const onChange = () => {
    setFormError("");
  };

  const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSummary("");
    setTasks("");
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const text = formData.get("text") as string;
    if (!isTextValid(text)) {
      setFormError("Некорректный формат текста");
      return;
    }

    setIsPending(true);
    setFormError("");
    try {
      const result = await analyseMeeting(text);
      setIsPending(false);
      setSummary(result.summary);
      if (result.tasks?.length > 0) {
        setTasks(formatTasks(result.tasks));
      } else {
        setTasks(
          "Сервис не обнаружил задачи, обсуждавшиеся на встрече. Так бывает, если задачи не были назначены конкретным исполнителям.",
        );
      }
    } catch (err) {
      setIsPending(false);
      setApiError((err as Error).message);
    }
  };

  return (
    <div className={styles.content}>
      <h1 className={styles.title}>
        Контекстный разбор встреч: саммари и задачи без лишних слов
      </h1>
      <p className={styles.description}>
        Загрузите транскрипт встречи — сервис выделяет ключевые решения, статусы
        и задачи с исполнителями. Саммари укладывается в 1–3 предложения, задачи
        приходят в чёткой структуре. Идеально, чтобы не терять договорённости.
      </p>
      <div>
        <form className={styles.form} onSubmit={onSubmit}>
          <TextArea
            name="text"
            className={styles.textarea}
            error={formError}
            onChange={onChange}
            label="Вставьте транскрипт встречи:"
          ></TextArea>
          <Button type="submit" className={styles.btn}>
            Проанализировать
          </Button>
          <Button variant="secondary" type="reset" className={styles.btn}>
            Очистить
          </Button>
        </form>
        <h2 className={styles.subtitle}>Результаты:</h2>
        {isPending ? (
          <Loader className={styles.loader}></Loader>
        ) : apiError ? (
          <div className={styles.errorMessage}>
            Произошла ошибка :( Попробуйте ещё раз.
          </div>
        ) : summary ? (
          <div className={styles.results}>
            <CopyableText label="Резюме" text={summary}></CopyableText>
            <CopyableText label="Задачи" text={tasks}></CopyableText>
          </div>
        ) : (
          <p className={styles.description}>
            Загрузите транскрипт встречи в поле выше и нажмите кнопку
            "Проанализировать". Результаты появятся здесь после обработки.
          </p>
        )}
      </div>
    </div>
  );
}
