from llm.client import LLMClient
from models.task import MeetingAnalysis, TaskItem, TasksResponse
from services.analysis_checker import AnalysisChecker
from services.load_prompt import load_prompt


def format_tasks_for_summary(tasks: list[TaskItem]) -> str:
    if not tasks:
        return "(Задачи не извлечены)"
    lines = []
    for t in tasks:
        line = f"- {t.task}"
        if t.assignee:
            line += f" (исполнитель: {t.assignee})"
        if t.deadline:
            line += f", срок: {t.deadline}"
        lines.append(line)
    return "\n".join(lines)


async def analyze_meeting(client: LLMClient,
                          transcript: str) -> MeetingAnalysis:
    extract_prompt = load_prompt("extract_tasks")

    extraction = await client.generate_structured(
        system=extract_prompt,
        user=transcript,
        response_schema=TasksResponse,
    )

    analysis_checker = AnalysisChecker(transcript)

    tasks = analysis_checker.get_valid_tasks(
        extraction.tasks, extraction.participants
        )

    summarize_prompt = load_prompt("summarize")
    summarize_prompt = (
        summarize_prompt
        .replace("${transcript}", transcript)
        .replace("${tasks_list}", format_tasks_for_summary(tasks))
    )

    summary = await client.generate_text(
        system="Ты — аналитик встреч.",
        user=summarize_prompt,
    )

    return MeetingAnalysis(summary=summary, tasks=tasks)
