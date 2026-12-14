import type { WorldNote } from "../db/entities";
import { RichTextEditor } from "./editor/RichTextEditor";

export default function EditDialog({
  entity,
  entityName,
  setShowEditConfirm,
  confirmEdit,
  defaultValue,
  value,
  onChange,
}: {
  entity: WorldNote;
  entityName: string;
  setShowEditConfirm: (show: boolean) => void;
  confirmEdit: () => void;
  defaultValue?: string;
  value?: string;
  onChange?: (nextValue: string) => void;
}) {
  const currentValue = value ?? defaultValue ?? "";

  return (
    <>
      <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 px-4">
        <div
          className="w-full max-w-sm rounded-lg border border-border bg-bg-card p-5 shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="text-lg text-text-primary font-display">
            Editing Note
          </h3>
         <div className="flex gap-2 items-center justify-between mt-2 mb-5">
           <h4 className="text-xs text-text-secondary font-display not-italic">{entity.entityName}</h4>
           <p className="capitalize text-xs rounded-md text-xs px-2 py-1 bg-accent-primary/20 text-accent-primary">
                      {entity.kind}
                    </p>
         </div>
         
          {entity.kind === "secret" ? (
             <textarea
            className="mt-2 w-full rounded-md border border-border bg-bg-card p-2 text-text-primary"
            placeholder={`Enter new ${entity.entityName} details here...`}
            value={currentValue}
            onChange={(e) => onChange?.(e.target.value)}
          />
          ) : (
            <RichTextEditor content={currentValue} onChange={(e) => onChange?.(e)} />
          )}
          <div className="mt-4 flex justify-end gap-2">
            <button
              onClick={() => setShowEditConfirm(false)}
              className="rounded-md border border-border px-3 py-1.5 text-sm"
            >
              Cancel
            </button>
            <button
              onClick={confirmEdit}
              className="rounded-md bg-blue-900 px-3 py-1.5 text-sm text-white"
            >
              Edit
            </button>
          </div>
        </div>
      </div>
    </>
  );
}