import type { Task } from "../model/task";

export function formatTasks(tasks: Task[]) {
  const result = tasks.reduce((res, task, index) => {
    const assignee = Array.isArray(task.assignee)
      ? task.assignee.join(", ")
      : task.assignee;
    const deadline = task.deadline ?? "";
    const toDo = task.task[0].toLowerCase() + task.task.slice(1);
    const formattedTask = assignee
      ? `${assignee} — ${toDo}.${deadline ? ` Дедлайн — ${deadline}.` : ""}`
      : `${toDo}.${deadline ? ` Дедлайн — ${deadline}.` : ""}`;
    res += formattedTask;
    if (index != tasks.length - 1) {
      res += "\n";
    }
    return res;
  }, "");
  return result;
}
