import { Fragment, type ElementType } from "react";

/** Renders text as words that rise into place when scrolled into view (see Interactions). */
export function Split({ text, as: Tag = "span", className = "", id }: { text: string; as?: ElementType; className?: string; id?: string }) {
  const words = text.split(" ");
  return (
    <Tag className={`split ${className}`} id={id} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split__w" aria-hidden="true">
            <span style={{ transitionDelay: `${i * 45}ms` }}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
