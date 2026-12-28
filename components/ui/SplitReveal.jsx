"use client";

// A heading that rises into place word by word from behind a mask, the
// opening move on Vista Energy's and most award-grade editorial sites.
//
// Each word sits in its own overflow-hidden slot and slides up from below
// its baseline, staggered, so a line reads as being set rather than faded
// in. The words stay real text in one element throughout: screen readers
// and search engines read the sentence, never fragments, and copy-paste
// works. Reduced motion renders the finished heading with no movement.
//
// `children` may mix plain strings and elements (an accent <span>); strings
// are split into words, elements are kept whole and animate as one word.

import React from "react";
import { useReveal } from "@/hooks/useReveal";

function tokens(children) {
  const out = [];
  React.Children.forEach(children, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      String(child)
        .split(/(\s+)/)
        .forEach((t) => {
          if (t === "") return;
          out.push(/^\s+$/.test(t) ? { space: true } : { text: t });
        });
    } else if (child) {
      // An element: split its own string children so an accent phrase
      // still rises word by word, keeping the element's styling.
      if (React.isValidElement(child) && typeof child.props.children === "string") {
        child.props.children
          .split(/(\s+)/)
          .forEach((t) => {
            if (t === "") return;
            out.push(
              /^\s+$/.test(t)
                ? { space: true }
                : { el: React.cloneElement(child, { key: undefined }, t) }
            );
          });
      } else if (React.isValidElement(child) && child.type === "br") {
        out.push({ br: true });
      } else {
        out.push({ el: child });
      }
    }
  });

  // Glue: a piece with no space before it (the gold full stop, the gold
  // square after a name) belongs to the word it follows, so it rides in the
  // same masked slot and the line can never break between them.
  const glued = [];
  for (const t of out) {
    const prev = glued[glued.length - 1];
    if (!t.space && !t.br && prev && !prev.space && !prev.br) {
      prev.extra = [...(prev.extra ?? []), t];
    } else {
      glued.push({ ...t });
    }
  }
  return glued;
}

function content(p) {
  return (
    <>
      {p.text ?? p.el}
      {p.extra?.map((x, i) => (
        <React.Fragment key={i}>{x.text ?? x.el}</React.Fragment>
      ))}
    </>
  );
}

export default function SplitReveal({
  as: Tag = "h2",
  children,
  className,
  delay = 0,
  stagger = 0.055,
  // Above the fold: the words rise from the first paint, in pure CSS, with no
  // wait for scripts. Otherwise they rise when the heading is scrolled to.
  immediate = false,
}) {
  const ref = useReveal();
  let n = 0;

  return (
    <Tag ref={immediate ? undefined : ref} className={className}>
      {tokens(children).map((p, i) => {
        if (p.space) return " ";
        if (p.br) return <br key={`br-${i}`} />;
        return (
          // Slightly taller and wider than the word, so descenders and the
          // gold full stop are never clipped by the mask.
          <span
            key={i}
            className="-mr-[0.1em] -mb-[0.08em] inline-block overflow-hidden pr-[0.1em] pb-[0.08em] align-bottom whitespace-nowrap"
          >
            <span
              className={immediate ? "inline-block animate-rise" : "reveal-word inline-block"}
              style={{ animationDelay: `${(delay + n++ * stagger).toFixed(3)}s` }}
            >
              {content(p)}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
