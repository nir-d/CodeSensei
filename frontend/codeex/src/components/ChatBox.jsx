import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function ChatBox({ explanation, theme = "dark" }) {
  const box = theme === "light"
    ? "flex-1 p-4 text-[#213547] bg-black/5 border-l border-black overflow-y-auto whitespace-pre-wrap leading-7"
    : "flex-1 p-5 text-gray-200 bg-white/5 border-l border-white/10 overflow-y-auto whitespace-pre-wrap leading-7";
  const codeInline = theme === "light"
    ? "bg-black/10 px-1 rounded"
    : "bg-white/10 px-1 rounded";
  const codeBlock = theme === "light"
    ? "bg-gray-100 border border-black p-3 rounded overflow-x-auto whitespace-pre-wrap break-words"
    : "bg-[rgba(17,24,39,0.8)] border border-white/10 p-3 rounded overflow-x-auto whitespace-pre-wrap break-words";

  return (
    <div className={box}>
      {explanation ? (
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({ inline, children, ...props }) {
              return inline ? (
                <code className={codeInline} {...props}>{children}</code>
              ) : (
                <pre className={codeBlock} {...props}><code>{children}</code></pre>
              );
            },
          }}
        >
          {explanation}
        </ReactMarkdown>
      ) : (
        "Your explanation will appear here."
      )}
    </div>
  );
}

export default ChatBox;
