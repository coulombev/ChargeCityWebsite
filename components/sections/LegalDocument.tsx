import type { ReactNode } from "react";

export type LegalBlock = { type: "h2" | "p" | "li" | "updated"; text: string };
export type LegalContent = { title: string; blocks: LegalBlock[] };

/** Turns email addresses and URLs in legal text into links. */
function linkify(text: string): ReactNode[] {
  const parts = text.split(/(\b[\w.+-]+@[\w-]+\.[\w.]+\b|https?:\/\/[^\s)\]]+)/g);
  return parts.map((part, i) => {
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) {
      return (
        <a key={i} href={`mailto:${part}`} className="font-medium text-mint-dark underline">
          {part}
        </a>
      );
    }
    if (/^https?:\/\//.test(part)) {
      return (
        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="font-medium text-mint-dark underline">
          {part}
        </a>
      );
    }
    return part;
  });
}

/** Groups consecutive list items so they render inside one <ul>. */
function group(blocks: LegalBlock[]) {
  const out: (LegalBlock | LegalBlock[])[] = [];
  for (const b of blocks) {
    const last = out[out.length - 1];
    if (b.type === "li" && Array.isArray(last)) last.push(b);
    else out.push(b.type === "li" ? [b] : b);
  }
  return out;
}

export default function LegalDocument({ content }: { content: LegalContent }) {
  const updated = content.blocks.find((b) => b.type === "updated");
  return (
    <>
      <section className="bg-parchment pt-32 pb-12 sm:pt-40">
        <div className="container-page max-w-3xl">
          <p className="eyebrow mb-4">Legal</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{content.title}</h1>
          {updated && <p className="mt-4 text-sm text-stone">Last updated {updated.text}</p>}
        </div>
      </section>
      <section className="bg-warm-white py-14 sm:py-20">
        <div className="prose-legal container-page max-w-3xl">
          {group(content.blocks).map((b, i) => {
            if (Array.isArray(b)) {
              return (
                <ul key={i}>
                  {b.map((li, j) => (
                    <li key={j}>{linkify(li.text)}</li>
                  ))}
                </ul>
              );
            }
            if (b.type === "updated") return null;
            if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
            return <p key={i}>{linkify(b.text)}</p>;
          })}
        </div>
      </section>
    </>
  );
}

export { LegalDocument };
