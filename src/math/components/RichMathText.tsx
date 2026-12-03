import katex from 'katex';
import { Fragment } from 'react';

interface RichMathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { kind: 'text'; value: string }
  | { kind: 'inline'; value: string }
  | { kind: 'block'; value: string };

function tokenizeMath(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf) {
      segments.push({ kind: 'text', value: textBuf });
      textBuf = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flushText();
        segments.push({ kind: 'block', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    if (input[i] === '$' && input[i - 1] !== '\\') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1) {
        flushText();
        segments.push({ kind: 'inline', value: input.slice(i + 1, end).trim() });
        i = end + 1;
        continue;
      }
    }

    textBuf += input[i];
    i++;
  }

  flushText();
  return segments;
}

function renderBoldAndLineBreaks(text: string) {
  const lines = text.split('\n');
  return lines.map((line, lIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return (
      <Fragment key={lIdx}>
        {lIdx > 0 && <br />}
        {parts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return (
              <strong key={pIdx} className="font-semibold text-black dark:text-[#f0f2f6]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
            return (
              <code
                key={pIdx}
                className="rounded-[4px] bg-black/[0.06] dark:bg-white/[0.09] px-1.5 py-0.5 text-[0.92em] font-medium text-black dark:text-[#e2e4e9]"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          return <Fragment key={pIdx}>{part}</Fragment>;
        })}
      </Fragment>
    );
  });
}

export function RichMathText({ text, className = '' }: RichMathTextProps) {
  const segments = tokenizeMath(text);

  return (
    <span className={`break-words ${className}`}>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') {
          return <Fragment key={idx}>{renderBoldAndLineBreaks(seg.value)}</Fragment>;
        }

        const isDisplay = seg.kind === 'block';
        const html = katex.renderToString(seg.value, {
          displayMode: isDisplay,
          throwOnError: false,
          strict: false,
        });

        if (isDisplay) {
          return (
            <span
              key={idx}
              className="block max-w-full overflow-x-auto py-1"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }

        const needsScroll = seg.value.length >= 38;
        return (
          <span
            key={idx}
            className={needsScroll ? 'math-inline-scroll' : 'inline'}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
}
