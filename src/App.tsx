import ReactMarkdown from "react-markdown";
import "./App.css";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import "highlight.js/styles/atom-one-dark.css";
import { useMarkdownEditor } from "./useMarkdownEditor";
import { copyToClipboard, downloadAsFile } from "./markdownUtils";

//github-dark.css eller tokyo-night-dark.css

export default function MarkdownEditor() {
  const {
    markdown,
    setMarkdown,
    editorRef,
    previewRef,
    handleScroll,
    insertTag,
  } = useMarkdownEditor();

  const handleCopy = async () => {
    if (await copyToClipboard(markdown)) {
      alert("Copied to clipboard!");
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-900 text-slate-200">
      <header className="h-12 border-b border-slate-700 flex items-center px-4 bg-slate-800 gap-4">
        <h1 className="font-bold text-sm uppercase tracking-widest mr-4">
          Markdown Editor
        </h1>

        <div className="flex gap-2">
          <button
            onClick={() => insertTag("**")}
            className="p-1 px-3 rounded bg-slate-700 hover:bg-slate-600 text-xs font-bold"
            title="Bold"
          >
            B
          </button>
          <button
            onClick={() => insertTag("*")}
            className="p-1 px-3 rounded bg-slate-700 hover:bg-slate-600 text-xs italic"
            title="Cursive"
          >
            I
          </button>
          <button
            onClick={() => insertTag("# ", "")}
            className="p-1 px-3 rounded bg-slate-700 hover:bg-slate-600 text-xs"
            title="Heading (H1)"
          >
            H
          </button>
          <button
            onClick={() => insertTag("```js\n", "\n```")}
            className="p-1 px-3 rounded bg-slate-700 hover:bg-slate-600 text-xs font-mono"
            title="Code Block"
          >
            &lt;/&gt;
          </button>
        </div>

        <div className="flex gap-2 ml-auto">
          <button
            onClick={handleCopy}
            className="p-1 px-3 rounded bg-blue-600 hover:bg-blue-500 text-xs font-semibold transition-colors"
          >
            Copy
          </button>
          <button
            onClick={() => downloadAsFile(markdown)}
            className="p-1 px-3 rounded bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold transition-colors"
          >
            Download .md
          </button>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        <section className="w-1/2 border-r border-slate-700 flex flex-col">
          <textarea
            ref={editorRef}
            onScroll={handleScroll}
            className="flex-1 p-6 bg-transparent resize-none outline-none font-mono text-sm leading-relaxed"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            spellCheck={false}
          />
        </section>

        <section
          ref={previewRef}
          className="w-1/2 p-6 overflow-y-auto prose prose-invert prose-pre:bg-[#282c34] prose-code:before:content-none prose-code:after:content-none max-w-none bg-slate-900 text-left"
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
          >
            {markdown}
          </ReactMarkdown>
        </section>
      </main>
    </div>
  );
}
