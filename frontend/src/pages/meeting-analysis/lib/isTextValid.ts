export function isTextValid(text: string): boolean {
  if (!text) {
    return false;
  }

  const preprocessed_text = text.replace(/[\s\t\n]+/, "");
  return preprocessed_text != "";
}
