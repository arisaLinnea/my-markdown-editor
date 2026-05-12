/**
 * Inserts markdown tags around a selection in a textarea.
 * Returns the new full text and the new cursor positions.
 */
export const getMarkdownInsertion = (
  textarea: HTMLTextAreaElement,
  prefix: string,
  suffix: string = prefix,
) => {
  const { selectionStart: start, selectionEnd: end, value: text } = textarea;
  const selection = text.substring(start, end);

  const newText =
    text.substring(0, start) +
    prefix +
    selection +
    suffix +
    text.substring(end);

  return {
    newText,
    newStart: start + prefix.length,
    newEnd: end + prefix.length,
  };
};

/**
 * Triggers a browser download for the markdown content.
 */
export const downloadAsFile = (content: string) => {
  const blob = new Blob([content], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const date = new Date().toISOString().split("T")[0];

  link.href = url;
  link.download = `document-${date}.md`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Copies text to clipboard.
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error("Copy failed", err);
    return false;
  }
};
