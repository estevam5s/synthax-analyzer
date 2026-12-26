import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import 'highlight.js/styles/github-dark.css';
import '@/styles/markdown.css';
import { Card } from './ui/card';

interface MarkdownContentProps {
  content: string;
}

export const MarkdownContent = ({ content }: MarkdownContentProps) => {
  return (
    <div className="markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeHighlight]}
        components={{
          // Headings
          h1: ({ children }) => (
            <h1 className="text-4xl font-bold mt-8 mb-4 pb-2 border-b-2 border-primary/20 text-foreground">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-3xl font-bold mt-6 mb-3 text-foreground">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-2xl font-semibold mt-5 mb-2 text-primary">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="text-xl font-semibold mt-4 mb-2 text-foreground">
              {children}
            </h4>
          ),

          // Paragraphs
          p: ({ children }) => (
            <p className="mb-4 text-base leading-7 text-foreground/90">
              {children}
            </p>
          ),

          // Lists
          ul: ({ children }) => (
            <ul className="mb-4 ml-6 list-disc space-y-2 text-foreground/90">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-4 ml-6 list-decimal space-y-2 text-foreground/90">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="text-base leading-7">{children}</li>
          ),

          // Code blocks
          code: ({ node, className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            const isInline = !match;

            if (isInline) {
              return (
                <code
                  className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono text-accent-foreground border border-border"
                  {...props}
                >
                  {children}
                </code>
              );
            }

            return (
              <Card className="my-4 overflow-hidden border-primary/20">
                <div className="bg-muted/50 px-4 py-2 border-b border-border flex items-center justify-between">
                  <span className="text-xs font-mono text-muted-foreground uppercase">
                    {match[1]}
                  </span>
                </div>
                <div className="relative">
                  <pre className="p-4 overflow-x-auto bg-card">
                    <code className={className} {...props}>
                      {children}
                    </code>
                  </pre>
                </div>
              </Card>
            );
          },

          // Blockquotes
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-primary/50 pl-4 my-4 italic text-muted-foreground bg-muted/30 py-2 rounded-r">
              {children}
            </blockquote>
          ),

          // Tables
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto">
              <table className="w-full border-collapse border border-border rounded-lg overflow-hidden">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-muted">{children}</thead>
          ),
          tbody: ({ children }) => (
            <tbody className="divide-y divide-border">{children}</tbody>
          ),
          tr: ({ children }) => (
            <tr className="border-b border-border">{children}</tr>
          ),
          th: ({ children }) => (
            <th className="px-4 py-3 text-left font-semibold text-sm text-foreground border-r border-border last:border-r-0">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-4 py-3 text-sm text-foreground/80 border-r border-border last:border-r-0">
              {children}
            </td>
          ),

          // Links
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-primary hover:text-primary/80 underline underline-offset-2 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),

          // Horizontal rule
          hr: () => (
            <hr className="my-8 border-t-2 border-border/50" />
          ),

          // Strong/Bold
          strong: ({ children }) => (
            <strong className="font-bold text-foreground">{children}</strong>
          ),

          // Emphasis/Italic
          em: ({ children }) => (
            <em className="italic text-foreground/90">{children}</em>
          ),
        }}
      >
        {content}
      </ReactMarkdown>

      <style jsx global>{`
        .markdown-content {
          line-height: 1.8;
        }

        .markdown-content pre {
          font-size: 0.875rem;
          line-height: 1.7;
        }

        .markdown-content code {
          font-family: 'Courier New', Courier, monospace;
        }

        /* Syntax highlighting customization */
        .hljs {
          background: transparent !important;
          padding: 0 !important;
        }

        .hljs-comment,
        .hljs-quote {
          color: #6a9955;
          font-style: italic;
        }

        .hljs-keyword,
        .hljs-selector-tag,
        .hljs-literal,
        .hljs-section,
        .hljs-link {
          color: #c586c0;
        }

        .hljs-string {
          color: #ce9178;
        }

        .hljs-number {
          color: #b5cea8;
        }

        .hljs-function .hljs-title,
        .hljs-title.function_ {
          color: #dcdcaa;
        }

        .hljs-params {
          color: #9cdcfe;
        }

        .hljs-built_in,
        .hljs-class .hljs-title {
          color: #4ec9b0;
        }

        .hljs-attr {
          color: #9cdcfe;
        }

        .hljs-variable,
        .hljs-template-variable {
          color: #9cdcfe;
        }

        .hljs-type {
          color: #4ec9b0;
        }

        .hljs-selector-class,
        .hljs-selector-attr,
        .hljs-selector-pseudo {
          color: #d7ba7d;
        }

        .hljs-operator {
          color: #d4d4d4;
        }

        .hljs-meta {
          color: #569cd6;
        }

        .hljs-deletion {
          color: #f44747;
        }

        .hljs-addition {
          color: #89d185;
        }
      `}</style>
    </div>
  );
};
