import { useState } from "react";
import { Field } from "./Field";
import type { SectionProps } from "./types";

export function WriterNotesSection({ draft, onChange }: SectionProps) {
  const [referenceInput, setReferenceInput] = useState("");
  const references = Array.isArray(draft.referenceLinks) ? draft.referenceLinks : [];

  const addReference = (value: string) => {
    const nextReference = value.trim();
    if (!nextReference) return;

    const nextReferences = [...new Set([...references, nextReference])];

    onChange("referenceLinks", nextReferences);
    setReferenceInput("");
  };

  const removeReference = (value: string) => {
    const referenceToRemove = value.trim();
    if (!referenceToRemove) return;

    const nextReferences = references.filter((reference) => reference !== referenceToRemove);

    onChange("referenceLinks", nextReferences);
  };

  return (
    <div className="flex flex-col gap-3">
        
      
      <Field
        label="Free note"
        richtext
        value={draft.writerNotes ?? ""}
        onChange={(v) => onChange("writerNotes", v)}
        placeholder="Anything goes here - Inspiration, research, unanswered questions, ideas "
      />
      <Field
        label="Pinned note"
        richtext
        value={draft.pinnedNote ?? ""}
        onChange={(v) => onChange("pinnedNote", v)}
        placeholder="Anything goes here - Inspiration, research, unanswered questions, ideas "
      />

      <div>
        <Field
          label="Inspiration & references"
          value={referenceInput}
          onChange={(v) => setReferenceInput(v)}
          placeholder="Paste urls to reference images, mood boards, research.."
        />
        {referenceInput.trim() !== "" && (
          <button onClick={() => addReference(referenceInput)}>Add Reference</button>
        )}
      </div>
      {references.map((reference, index) => (
        <div
          key={index}
          className="flex justify-between items-center gap-1 rounded-md border border-accent-primary/30 bg-accent-primary/10 px-2.5 py-1 text-sm text-accent-primary"
        >
          <a href={reference} target="_blank" rel="noopener noreferrer">
            {reference}
          </a>
          <button onClick={() => removeReference(reference)}>
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
