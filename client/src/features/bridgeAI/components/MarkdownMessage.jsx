import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import CodeBlock from "./CodeBlock";

const MarkdownMessage = ({ content }) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({ inline, className, children }) {
          const match = /language-(\w+)/.exec(className || "");

          if (!inline) {
            return (
              <CodeBlock
                language={match?.[1] || "javascript"}
                value={String(children).replace(/\n$/, "")}
              />
            );
          }

          return (
            <code className="rounded bg-slate-700 px-1 py-0.5 text-cyan-300">
              {children}
            </code>
          );
        },

        h1: ({ children }) => (
          <h1 className="mb-3 text-3xl font-bold">
            {children}
          </h1>
        ),

        h2: ({ children }) => (
          <h2 className="mb-2 mt-5 text-2xl font-semibold">
            {children}
          </h2>
        ),

        h3: ({ children }) => (
          <h3 className="mb-2 mt-4 text-xl font-semibold">
            {children}
          </h3>
        ),

        p: ({ children }) => (
          <p className="mb-3 leading-8">
            {children}
          </p>
        ),

        ul: ({ children }) => (
          <ul className="mb-4 list-disc space-y-2 pl-6">
            {children}
          </ul>
        ),

        ol: ({ children }) => (
          <ol className="mb-4 list-decimal space-y-2 pl-6">
            {children}
          </ol>
        ),

        blockquote: ({ children }) => (
          <blockquote className="my-4 border-l-4 border-cyan-500 pl-4 italic text-slate-300">
            {children}
          </blockquote>
        ),

        table: ({ children }) => (
          <div className="overflow-x-auto">
            <table className="my-4 w-full border-collapse">
              {children}
            </table>
          </div>
        ),

        th: ({ children }) => (
          <th className="border border-slate-700 bg-slate-800 p-3 text-left">
            {children}
          </th>
        ),

        td: ({ children }) => (
          <td className="border border-slate-700 p-3">
            {children}
          </td>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
};

export default MarkdownMessage;