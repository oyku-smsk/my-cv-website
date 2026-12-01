import type { ReactNode } from 'react';

interface MessageContentProps {
  text: string;
}

function renderInlineFormatting(line: string): ReactNode[] {
  const segments = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return segments.map((segment, index) => {
    if (segment.startsWith('**') && segment.endsWith('**') && segment.length > 4) {
      return (
        <strong key={index} className="font-semibold text-ink">
          {segment.slice(2, -2)}
        </strong>
      );
    }
    if (segment.startsWith('`') && segment.endsWith('`') && segment.length > 2) {
      return (
        <code
          key={index}
          className="rounded bg-cream px-1.5 py-0.5 font-mono text-[12px] text-ink"
        >
          {segment.slice(1, -1)}
        </code>
      );
    }
    return segment;
  });
}

/** Safely renders assistant responses with paragraphs, bold text, inline code, and lists. */
export function MessageContent({ text }: MessageContentProps) {
  const lines = text.split('\n');
  const elements: ReactNode[] = [];
  let listItems: string[] = [];

  function flushList(keyPrefix: string) {
    if (listItems.length === 0) {
      return;
    }
    elements.push(
      <ul key={keyPrefix} className="my-1.5 space-y-1 pl-1">
        {listItems.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blush-400" />
            <span>{renderInlineFormatting(item)}</span>
          </li>
        ))}
      </ul>
    );
    listItems = [];
  }

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();
    const bulletMatch = trimmed.match(/^(?:[-*]|\d+\.)\s+(.+)$/);

    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
      return;
    }

    flushList(`list-${index}`);

    if (!trimmed) {
      return;
    }

    elements.push(
      <p key={`p-${index}`} className="leading-relaxed not-first:mt-2">
        {renderInlineFormatting(trimmed)}
      </p>
    );
  });

  flushList('list-end');

  return <div className="text-[13.5px] leading-relaxed">{elements}</div>;
}
