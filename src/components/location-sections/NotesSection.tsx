import {
  type SectionProps,
} from "./types";
import { Field } from "../character-sections/Field";
import { useState } from "react";

export const typeButtonClass =
  "border rounded-sm p-3 text-text-primary/90 text-sm cursor-pointer";

export function NotesSection({ draft, onChange }: SectionProps) {
  const [scenesInput, setScenesInput] = useState("");
  const [referenceInput, setReferenceInput] = useState("");

  const scenes = Array.isArray(draft.scenesSetHere) ? draft.scenesSetHere : [];
  const references = Array.isArray(draft.referenceLinks) ? draft.referenceLinks : [];

  const addScene = (value: string) => {
    const nextscene = value.trim();
    if (!nextscene) return;

    const nextscenes = [...new Set([...scenes, nextscene])];

    onChange("scenesSetHere", nextscenes);
    setScenesInput("");
  };

  const removeScene = (value: string) => {
    const sceneToRemove = value.trim();
    if (!sceneToRemove) return;

    const nextscenes = scenes.filter((scene) => scene !== sceneToRemove);

    onChange("scenesSetHere", nextscenes);
  };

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
        label="Free Notes"
        value={draft.writerNotes ?? ""}
        richtext
        onChange={(v) => onChange("writerNotes", v)}
        placeholder="Capital City, Flower Shop..."
      />
      <div >
        <Field
          label="Scenes set here"
          value={scenesInput}
          onChange={(v) => setScenesInput(v)}
          placeholder="e.g. Chapter 3 arrival, final confrontation…"
        />
        {scenesInput.trim() !== "" && (
          <button onClick={() => addScene(scenesInput)}>Add Scene</button>
        )}
      </div>
      {scenes.map((scene, index) => (
        <div
          key={index}
          className="flex justify-between items-center gap-1 rounded-md border border-accent-primary/30 bg-accent-primary/10 px-2.5 py-1 text-sm text-accent-primary"
        >
          <span>{scene}</span>
          <button onClick={() => removeScene(scene)}>
            ×
          </button>
        </div>
      ))}

      <div>
        <Field
          label="Visual references"
          value={referenceInput}
          onChange={(v) => setReferenceInput(v)}
          placeholder="Links to Pinterest boards, architecture references, mood images…"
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
