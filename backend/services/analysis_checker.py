import re
import unicodedata

from models.task import TaskItem


class AnalysisChecker:

    def __init__(self, transcript: str):
        self.transcript = transcript

    @staticmethod
    def normalize(text: str) -> str:
        text = unicodedata.normalize("NFKC", text).lower()
        return re.sub(r"\s+", " ", text).strip()

    def is_grounded(self, quote: str, transcript: str) -> bool:
        return bool(self.normalize(quote)) and \
            self.normalize(quote) in self.normalize(transcript)

    def get_grounded_tasks(self, tasks: list[TaskItem]) -> list[TaskItem]:
        return [t for t in tasks if self.is_grounded(
            t.source_quote, self.transcript
            )]

    def is_assignee_in_participants(
        self, assignee: str | list[str], participants: list[str]
    ) -> bool:
        normalized_participants = [self.normalize(p) for p in participants]
        if isinstance(assignee, list):
            normalized_assignees = [self.normalize(a) for a in assignee]
            return bool([
                item for item in normalized_assignees
                if item in normalized_participants
                ])
        else:
            return bool(self.normalize(assignee) in normalized_participants)

    def get_valid_tasks(
        self, tasks: list[TaskItem], participants: list[str]
    ) -> list[TaskItem]:
        grounded_tasks = self.get_grounded_tasks(tasks)
        filtered_tasks = []
        for t in grounded_tasks:
            if (
                t.assignee is not None and
                (not (
                    self.is_assignee_in_participants(t.assignee, participants)
                    )
                    and "внешний" not in self.normalize(t.notes or ""))
            ):
                continue
            else:
                filtered_tasks.append(t)
        return filtered_tasks
