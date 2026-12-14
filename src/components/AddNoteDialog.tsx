import { useEffect, useState } from "react";
import { getAllEntities, updateCharacter, updateLocation } from "../db/entities";
import { RichTextEditor } from "./editor/RichTextEditor";
import type { AnyEntity } from "../types/entities";
import { useWorldStore } from "../store/worldStore";

type NoteKind = "writerNotes" | "pinnedNote" | "secret";

export default function AddNote({
  onClose,
  onCreated,
}: {
  onClose?: () => void;
  onCreated?: () => void;
}) {
  const [allEntities, setAllEntities] = useState<AnyEntity[]>([]);
  const [selectedEntityId, setSelectedEntityId] = useState("");
  const [noteKind, setNoteKind] = useState<NoteKind>("writerNotes");
  const [secretKey, setSecretKey] = useState("secret");
  const [content, setContent] = useState("");
  const currentWorldId = useWorldStore((s) => s.currentWorldId);

  useEffect(() => {
    if (!currentWorldId) return;
    refresh(currentWorldId);
  }, [currentWorldId]);

  async function refresh(worldId: string) {
    const entities = await getAllEntities(worldId);
    setAllEntities(entities);
    if (!selectedEntityId && entities.length > 0) {
      setSelectedEntityId(entities[0].id);
    }
  }

  const selectedEntity =
    allEntities.find((entity) => entity.id === selectedEntityId) ?? null;

 function addNote(entity:AnyEntity){
    setSelectedEntityId(entity.id);

    
 }

  async function handleSave() {
    if (!selectedEntity || !currentWorldId) return;
    if (!content.trim()) return;

    if (selectedEntity.type === "character") {
      if (noteKind === "writerNotes") {
        await updateCharacter(selectedEntity.id, { writerNotes: content });
      } else if (noteKind === "pinnedNote") {
        await updateCharacter(selectedEntity.id, { pinnedNote: content });
      } else {
        await updateCharacter(selectedEntity.id, {
          secrets: {
            ...(selectedEntity.secrets ?? {}),
            [secretKey.trim() || "secret"]: content,
          },
        });
      }
    } else if (selectedEntity.type === "location") {
      if (noteKind === "writerNotes") {
        await updateLocation(selectedEntity.id, { writerNotes: content });
      } else if (noteKind === "pinnedNote") {
        await updateLocation(selectedEntity.id, { pinnedNote: content });
      } else {
        await updateLocation(selectedEntity.id, {
          secrets: {
            ...(selectedEntity.secrets ?? {}),
            [secretKey.trim() || "secret"]: content,
          },
        });
      }
    } else {
      return;
    }

    onCreated?.();
    onClose?.();
  }

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-4xl rounded-xl border border-border bg-bg-card p-5 shadow-xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-text-secondary">
              New note
            </p>
            <h3 className="font-display text-xl text-text-primary">
              Create note
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-border px-2 py-1 text-sm text-text-secondary"
          >
            Close
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-[220px_1fr]">
          <div className="rounded-lg border border-border bg-bg-surface p-3">
            <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-text-secondary">
              Entity
            </p>
            <div className="flex max-h-72 flex-col gap-2 overflow-y-auto">
              {allEntities.map((entity) => (
                <button
                  key={entity.id}
                  type="button"
                  onClick={() => {setSelectedEntityId(entity.id)}}
                  className={`rounded-md border px-3 py-2 text-left text-sm transition ${
                    selectedEntityId === entity.id
                      ? "border-accent-primary bg-accent-primary/10 text-accent-primary"
                      : "border-border bg-bg-card text-text-primary"
                  }`}
                >
                  {entity.name}
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-text-secondary">
                    {entity.type}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {[
                { label: "Writer's notes", value: "writerNotes" },
                { label: "Pinned note", value: "pinnedNote" },
                { label: "Secret", value: "secret" },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setNoteKind(option.value as NoteKind)}
                  className={`rounded-md border px-3 py-1.5 text-sm ${
                    noteKind === option.value
                      ? "border-accent-primary bg-accent-primary/10 text-accent-primary"
                      : "border-border bg-bg-card text-text-secondary"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {noteKind === "secret" && (
              <label className="block text-sm text-text-secondary">
                Secret key
                <input
                  value={secretKey}
                  onChange={(event) => setSecretKey(event.target.value)}
                  className="mt-1 w-full rounded-md border border-border bg-bg-surface px-3 py-2 text-text-primary outline-none focus:border-accent-primary"
                  placeholder="secret, motive, reveal..."
                />
              </label>
            )}

            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-text-secondary">
                Content
              </p>
              <RichTextEditor content={content} onChange={setContent} />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-border px-3 py-2 text-sm text-text-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={!selectedEntity || !content.trim()}
                className="rounded-md bg-accent-primary px-3 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                Save note
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}