// One Words on Marble edition, set as text to be read: a narrow column of
// large, dark type. Scripture sits on its own tinted panel, so a reader
// always knows which words are the Bible's and which are Opeyemi's; then
// numbered points for the practical part, and the closing line set large. The signature is added here, so editions never carry
// their own greetings or sign-offs.

import ScriptureRef from "@/components/words/ScriptureRef";
import { wordsOnMarble } from "@/data/wordsOnMarble";

// "**word**" → bold, so an edition keeps the emphasis it was written with.
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") ? (
      <strong key={i} className="font-bold text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  );
}

function Block({ block }) {
  switch (block.type) {
    case "verse":
      return (
        <figure className="my-8 rounded-2xl border-l-4 border-gold bg-alabaster px-5 py-5 sm:px-8 sm:py-7">
          <blockquote className="font-display text-[clamp(1.3rem,2.4vw,1.55rem)] leading-[1.45] font-semibold tracking-[-0.01em] text-ink">
            &ldquo;{block.text}&rdquo;
          </blockquote>
          <figcaption className="mt-3">
            <ScriptureRef>{block.ref}</ScriptureRef>
          </figcaption>
        </figure>
      );
    case "h":
      return (
        <h3 className="mt-14 mb-2 font-display text-[clamp(1.35rem,2.6vw,1.75rem)] leading-tight font-extrabold tracking-[-0.025em] text-ink">
          {block.text}
        </h3>
      );
    case "lines":
      return (
        <p
          className={`my-6 text-xl leading-[1.7] ${block.weight === "normal" ? "text-ink" : "font-semibold text-ink"}`}
        >
          {block.lines.map((l, i) => (
            <span key={i} className="block">
              <Rich text={l} />
            </span>
          ))}
        </p>
      );
    case "list":
      return (
        <div className="my-10">
          {block.intro && (
            <p className={`text-xl leading-[1.7] text-ink ${block.boldIntro ? "font-bold" : ""}`}>{block.intro}</p>
          )}
          <ol className="mt-5 divide-y divide-hairline border-y border-hairline">
            {block.items.map((item, i) => (
              <li key={item.title} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-2 py-6">
                <span className="numeric font-display text-3xl leading-none font-black tracking-tight text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-display text-[1.35rem] leading-snug font-extrabold tracking-[-0.015em] text-ink">
                    {item.title}
                  </span>
                  {item.body && (
                    <span className="mt-2 block text-lg leading-relaxed text-ink">{item.body}</span>
                  )}
                  {item.ref && (
                    <span className="mt-1 block">
                      <ScriptureRef>{item.ref}</ScriptureRef>
                    </span>
                  )}
                  {item.verse && (
                    <span className="mt-3 block rounded-xl border-l-4 border-gold bg-alabaster px-4 py-4 sm:px-5">
                      <span className="block text-lg leading-relaxed font-medium text-ink">
                        &ldquo;{item.verse.text}&rdquo;
                      </span>
                      <span className="mt-1 block">
                        <ScriptureRef>{item.verse.ref}</ScriptureRef>
                      </span>
                    </span>
                  )}
                  {item.after && (
                    <span className="mt-3 block text-lg leading-relaxed text-ink">{item.after}</span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </div>
      );
    case "areas":
      return (
        <div className="my-10">
          <p className="text-xl leading-[1.7] font-bold text-ink">{block.intro}</p>
          <dl className="mt-5 divide-y divide-hairline border-y border-hairline">
            {block.items.map((item) => (
              <div key={item.title} className="grid gap-1 py-4 sm:grid-cols-2 sm:items-baseline sm:gap-6">
                <dt className="font-display text-lg leading-tight font-extrabold tracking-[-0.02em] text-ink">{item.title}</dt>
                <dd className="text-lg leading-relaxed text-ink">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      );
    case "close":
      return (
        <div className="mt-14 border-t-2 border-ink pt-7">
          <p className="text-base font-bold text-slate">Take this with you</p>
          <p className="mt-3 font-display text-[clamp(1.75rem,4vw,2.6rem)] leading-[1.15] font-extrabold tracking-[-0.025em] text-ink">
          {block.lines.map((l, i) => (
            <span key={i} className={i === block.lines.length - 1 ? "block text-gold-ink" : "block"}>
              {l}
            </span>
          ))}
          </p>
        </div>
      );
    default:
      return (
        <p className="my-6 text-xl leading-[1.7] text-ink">
          {block.label && <strong className="font-bold text-ink">{block.label} </strong>}
          <Rich text={block.text} />
          {block.ref && (
            <span className="mt-1 block">
              <ScriptureRef>{block.ref}</ScriptureRef>
            </span>
          )}
        </p>
      );
  }
}

export default function EditionBody({ edition }) {
  return (
    <div className="[&>*:first-child]:mt-0">
      {edition.body.map((block, i) => (
        <Block key={i} block={block} />
      ))}
      <p className="mt-10 flex items-center gap-3 text-base font-semibold text-slate">
        <span aria-hidden="true" className="h-px w-8 bg-gold" />
        <span>
          {wordsOnMarble.name} by <span className="text-ink">{wordsOnMarble.author}</span>
        </span>
      </p>
    </div>
  );
}
