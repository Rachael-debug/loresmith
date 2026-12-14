import { RichTextView } from "./editor/RichTextView";
import { useState, useEffect } from "react";
import { type WorldNote } from "../db/entities";
import DeleteDialog from "./DeleteDialog";
import EditDialog from "./EditNoteDialog";

export default function IndividualNote({
  handleDelete,
  note,
  _worldId,
  date,
  handleEdit,
}: {
  note: WorldNote;
  handleDelete?: () => Promise<void>;
  handleEdit?: (nextContent: string) => Promise<void>;
  _worldId: string | null;
  date: string;
}) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showEditConfirm, setShowEditConfirm] = useState(false);
  const [draftContent, setDraftContent] = useState(note.content || "");

  useEffect(() => {
    setDraftContent(note.content || "");
  }, [note]);

  async function confirmDelete() {
    if (!handleDelete) return;
    setShowDeleteConfirm(false);
    await handleDelete();
  }

  async function confirmEdit() {
    if (!handleEdit) return;
    setShowEditConfirm(false);
    await handleEdit(draftContent);
  }

  return (
    <div className="sidepanel border-t border-border">
      <div className="head">
        <h4>{note.entityType}</h4>
        <h1>{note.entityName}</h1>
        <p className="italic lowercase text-[10px] text-text-secondary">{date}</p>
      </div>
      <div className="panelmain pb-20">
        <h5>{note.label}</h5>
        <hr />
        {note.content && <RichTextView content={note.content || "No description available"} />}
      </div>
      <div className="bottom text-xs">
        <button onClick={() => setShowEditConfirm(true)}>Edit</button>
        <button onClick={() => setShowDeleteConfirm(true)}>Delete</button>
      </div>

      {showDeleteConfirm && (
        <DeleteDialog
          entityName="Note"
          entity={`${note.entityName} ${note.kind} (note)`}
          setShowDeleteConfirm={setShowDeleteConfirm}
          confirmDelete={confirmDelete}
        />
      )}

      {showEditConfirm && (
        <EditDialog
          entityName={note.entityType}
          entity={note}
          setShowEditConfirm={setShowEditConfirm}
          confirmEdit={confirmEdit}
          defaultValue={note.content || "No description available"}
          value={draftContent}
          onChange={setDraftContent}
        />
      )}
    </div>
  );
}
