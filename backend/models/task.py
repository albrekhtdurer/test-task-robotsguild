from typing import Optional

from pydantic import BaseModel


class TaskItem(BaseModel):
    task: str
    assignee: Optional[str | list[str]] = None
    deadline: Optional[str] = None
    notes: Optional[str] = None
    source_quote: str


class TasksResponse(BaseModel):
    tasks: list[TaskItem]
    participants: list[str]


class MeetingAnalysis(BaseModel):
    summary: str
    tasks: list[TaskItem] = []
