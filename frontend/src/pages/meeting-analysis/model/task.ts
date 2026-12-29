export interface Task {
  task: string;
  assignee: string | string[];
  deadline: string | null;
  notes: string | null;
  source_quote: string;
}
