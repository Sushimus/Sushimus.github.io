/**
 * Of Moss and Bones encounter editor. DEV ONLY: mounted at /moss/editor by the
 * dev-only-pages integration in astro.config.mjs and never published.
 * Edit encounters, then "Download JSON" and save the file into src/content/moss/encounters.
 */
import { useState } from "react";
import { START_ID, type Encounter, type EncounterMap } from "./types";
import "./editor.css";

type Props = {
  encounters: EncounterMap;
};

type Draft = Partial<Encounter> & { id: string };

const EMPTY_FORM = {
  header: "",
  asciiUrl: "",
  content: "",
  dialoguePreview: "",
  requirements: "",
  options: [] as { id: string }[],
};

function toForm(data: Partial<Encounter> | undefined) {
  if (!data) return { ...EMPTY_FORM };
  return {
    header: data.header ?? "",
    asciiUrl: data.asciiUrl ?? "",
    content: data.content ?? "",
    dialoguePreview: data.dialoguePreview ?? "",
    requirements: (data.requirements ?? []).join(", "),
    options: data.options ?? [],
  };
}

export default function Editor({ encounters }: Props) {
  const [currentId, setCurrentId] = useState(START_ID);
  const [inputId, setInputId] = useState(START_ID);
  /** Unsaved work, keyed by encounter id. */
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [form, setForm] = useState(() => toForm(encounters[START_ID]));
  const [isAdding, setIsAdding] = useState(false);
  const [newOptId, setNewOptId] = useState("");

  const lookup = (id: string): Partial<Encounter> | undefined => drafts[id] ?? encounters[id];

  function currentEncounter(): Encounter {
    return {
      id: currentId,
      header: form.header,
      asciiUrl: form.asciiUrl,
      content: form.content,
      dialoguePreview: form.dialoguePreview,
      requirements: form.requirements
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean),
      options: form.options,
    };
  }

  /** Save the current form as a draft, then load another encounter. */
  function switchTo(newId: string) {
    if (!newId || newId === currentId) return;
    const updated: Record<string, Draft> = { ...drafts, [currentId]: currentEncounter() };
    if (!updated[newId] && !encounters[newId]) updated[newId] = { id: newId };
    setDrafts(updated);
    setForm(toForm(updated[newId] ?? encounters[newId]));
    setCurrentId(newId);
    setInputId(newId);
  }

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function saveOption() {
    if (!newOptId) return;
    set("options", [...form.options, { id: newOptId }]);
    setNewOptId("");
    setIsAdding(false);
  }

  function downloadJson() {
    const blob = new Blob([JSON.stringify(currentEncounter(), null, 2) + "\n"], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${currentId || "new_encounter"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="editor">
      <aside className="editor-column">
        <h3>Opened Files</h3>
        <div className="editor-stack">
          {Object.keys(drafts).map((id) => (
            <button
              key={id}
              type="button"
              className={`button ${id === currentId ? "is-current" : ""}`}
              onClick={() => switchTo(id)}
            >
              {id} {drafts[id]?.header ? `(${drafts[id].header})` : ""}
            </button>
          ))}
        </div>
      </aside>

      <section className="editor-column panel">
        <h2>Editing: {currentId}</h2>

        <label className="editor-field">
          <span>Load/Edit ID:</span>
          <span className="editor-row">
            <input value={inputId} onChange={(e) => setInputId(e.target.value)} />
            <button type="button" className="button" onClick={() => switchTo(inputId)}>
              Go
            </button>
          </span>
        </label>

        <label className="editor-field">
          <span>Header:</span>
          <input value={form.header} onChange={(e) => set("header", e.target.value)} />
        </label>

        <label className="editor-field">
          <span>ASCII file name:</span>
          <input value={form.asciiUrl} onChange={(e) => set("asciiUrl", e.target.value)} />
        </label>

        <label className="editor-field">
          <span>Preview Text:</span>
          <input value={form.dialoguePreview} onChange={(e) => set("dialoguePreview", e.target.value)} />
        </label>

        <label className="editor-field">
          <span>Requirements (comma separated):</span>
          <input value={form.requirements} onChange={(e) => set("requirements", e.target.value)} />
        </label>

        <label className="editor-field">
          <span>Content (Markdown):</span>
          <textarea rows={5} value={form.content} onChange={(e) => set("content", e.target.value)} />
        </label>

        <div className="editor-options">
          <h3>Options</h3>

          {form.options.map((opt, i) => {
            const target = lookup(opt.id);
            return (
              <div key={i} className="editor-option">
                <strong>ID: {opt.id}</strong>
                {target ? (
                  <>
                    <p>Preview: {target.dialoguePreview}</p>
                    <p>Reqs: {target.requirements?.join(", ") || "None"}</p>
                  </>
                ) : (
                  <p className="editor-missing">File not found. Will make new.</p>
                )}
                <div className="editor-row">
                  <button type="button" className="button" onClick={() => switchTo(opt.id)}>
                    Load
                  </button>
                  <button
                    type="button"
                    className="button"
                    onClick={() => {
                      const newId = prompt("New Option ID:", opt.id);
                      if (newId)
                        set(
                          "options",
                          form.options.map((o, j) => (j === i ? { id: newId } : o)),
                        );
                    }}
                  >
                    Edit This ID
                  </button>
                  <button
                    type="button"
                    className="button"
                    onClick={() =>
                      set(
                        "options",
                        form.options.filter((_, j) => j !== i),
                      )
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}

          {isAdding ? (
            <div className="editor-field">
              <input
                placeholder="New Option ID"
                value={newOptId}
                onChange={(e) => setNewOptId(e.target.value)}
              />
              <span className="editor-row">
                <button type="button" className="button" onClick={saveOption}>
                  Save
                </button>
                <button type="button" className="button" onClick={() => setIsAdding(false)}>
                  Cancel
                </button>
              </span>
            </div>
          ) : (
            <button type="button" className="button" onClick={() => setIsAdding(true)}>
              Add Option
            </button>
          )}
        </div>

        <div className="editor-row editor-actions">
          <button type="button" className="button" onClick={downloadJson}>
            Download JSON
          </button>
          {/* TODO: "Test Tree" (walk every path from Start and report dead ends). */}
        </div>
      </section>

      <aside className="editor-column">
        {/* TODO: future tools column. */}
        <h3>Future Tools Here</h3>
      </aside>
    </div>
  );
}
