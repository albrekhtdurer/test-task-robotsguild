import type { Task } from "../model/task";

const ENDPOINT = import.meta.env.VITE_API_URL + "/summarizer/";

interface AnalysisResponse {
  summary: string;
  tasks: Task[];
}

export async function analyseMeeting(text: string): Promise<AnalysisResponse> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify({ text: text }),
  });
  return res.ok ? res.json() : res.json().then((err) => Promise.reject(err));
}
