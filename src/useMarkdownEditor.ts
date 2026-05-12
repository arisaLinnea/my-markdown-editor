import { useState, useEffect, useRef } from "react";
import { getMarkdownInsertion } from "./markdownUtils";

const STORAGE_KEY = "saved-markdown";
const DEFAULT_TEXT = "# Hello World!\nWrite something here...";

export function useMarkdownEditor() {
  const [markdown, setMarkdown] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_TEXT;
  });

  const editorRef = useRef<HTMLTextAreaElement>(null);
  const previewRef = useRef<HTMLElement>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, markdown);
  }, [markdown]);

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    const editor = e.currentTarget;
    const preview = previewRef.current;
    if (preview) {
      const scrollPercentage =
        editor.scrollTop / (editor.scrollHeight - editor.clientHeight);
      preview.scrollTop =
        scrollPercentage * (preview.scrollHeight - preview.clientHeight);
    }
  };

  const insertTag = (prefix: string, suffix: string = prefix) => {
    if (!editorRef.current) return;

    const { newText, newStart, newEnd } = getMarkdownInsertion(
      editorRef.current,
      prefix,
      suffix,
    );
    setMarkdown(newText);

    setTimeout(() => {
      if (editorRef.current) {
        editorRef.current.focus();
        editorRef.current.setSelectionRange(newStart, newEnd);
      }
    }, 0);
  };

  return {
    markdown,
    setMarkdown,
    editorRef,
    previewRef,
    handleScroll,
    insertTag,
  };
}
