import { useState } from "react";
import Markdown from "react-markdown";
import { FALLBACK_ID, START_ID, type AsciiMap, type EncounterMap } from "./types";
import "./moss.css";

type Props = {
  encounters: EncounterMap;
  ascii: AsciiMap;
};

/** Font size that keeps ASCII art roughly the same size whatever its character count. */
function asciiFontSize(art: string) {
  return `${3000 / Math.max(art.length, 1)}rem`;
}

export default function Game({ encounters, ascii }: Props) {
  const [currentId, setCurrentId] = useState(START_ID);
  const [inventory] = useState<string[]>([]);

  const encounter = encounters[currentId] ?? encounters[FALLBACK_ID];
  if (!encounter) return <p className="moss-error">ErrorCode: Rock</p>;

  const art = encounter.asciiUrl ? ascii[encounter.asciiUrl] : undefined;

  const options = encounter.options.map((opt) => {
    const target = encounters[opt.id];
    const reqs = target?.requirements ?? [];
    const unlocked = reqs.every((r) => inventory.includes(r));
    const reqText = reqs.length > 0 ? `\n[${reqs.join("] [")}]` : "";
    return {
      id: opt.id,
      label: (target ? target.dialoguePreview : "Missing Text") + reqText,
      unlocked,
    };
  });

  return (
    <div className="moss-encounter">
      {art && (
        <div className="moss-ascii">
          <pre style={{ fontSize: asciiFontSize(art) }}>{art}</pre>
        </div>
      )}

      <section className="panel">
        <h2>{encounter.header}</h2>
        <Markdown>{encounter.content}</Markdown>
      </section>

      {options.length > 0 && (
        <div className="panel moss-options">
          {options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className="button"
              disabled={!opt.unlocked}
              onClick={() => setCurrentId(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
