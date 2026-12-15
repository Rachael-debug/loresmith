import type { ReactNode } from "react";

const CARD_SIZE = {
  /** Edit dialog: narrow card. */
  sm: "max-w-sm rounded-lg",
  /** Create dialog: wide card with the entity picker. */
  lg: "max-w-4xl rounded-xl",
} as const;

/** Full-screen dimmed overlay with a centred card, shared by the note dialogs. */
export function NoteDialogFrame({
  size,
  children,
}: {
  size: keyof typeof CARD_SIZE;
  children: ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 px-4">
      <div
        className={`w-full ${CARD_SIZE[size]} border border-border bg-bg-card p-5 shadow-xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
