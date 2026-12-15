import type { ReactNode } from "react";
import { IconX } from "@tabler/icons-react";
import { useTheme } from "../theme/theme";
import type { AnyEntity } from "../types/entities";
import { EntityLookupProvider } from "./editor/EntityLookupContext";
import { RichTextView } from "./editor/RichTextView";
import WorldNav from "./WorldNav";
import { EmptyBox } from "./EmptyBox";

/**
 * Shared layout for the character and location list pages: the WorldNav header
 * with an "+ Add" button, a card grid (or an empty state), and a fixed detail
 * panel on the right for the selected item.
 */
export function EntityListLayout<T extends AnyEntity>({
  title,
  worldName,
  addLabel,
  onAdd,
  items,
  lookupEntities,
  emptyTitle,
  emptySubtitle,
  renderCardSubtitle,
  selected,
  onSelect,
  renderDetail,
  wrapInColumn = false,
}: {
  title: string;
  worldName?: string;
  /** Singular entity label; rendered as "+ Add {addLabel lower-cased}". */
  addLabel: string;
  onAdd: () => void;
  items: T[];
  /** Entities used to resolve wiki links inside card descriptions. */
  lookupEntities: AnyEntity[];
  emptyTitle: string;
  emptySubtitle: string;
  renderCardSubtitle: (item: T) => ReactNode;
  selected: T | undefined;
  onSelect: (item: T | undefined) => void;
  renderDetail: (item: T) => ReactNode;
  /** Wrap the page in a full-height flex column (the character list does this). */
  wrapInColumn?: boolean;
}) {
  const { theme } = useTheme();

  const content = (
    <>
      <WorldNav title={title} world={worldName}>
        <button
          onClick={onAdd}
          className={`rounded-lg text-xs border border-border bg-bg-surface px-3 py-1.5 text-text-primary ${theme.id === "literary-historical" ? "text-white" : ""} `}
        >
          + Add {addLabel.toLowerCase()}
        </button>
      </WorldNav>

      <div
        className={`grid overflow-hidden  relative grid-rows-[auto_1fr]  ${selected ? "md:grid-cols-[1fr_300px]" : "grid-cols-1"}`}
      >
        <div className="p-4 overflow-y-scroll ">
          {items.length < 1 ? (
            <EmptyBox title={emptyTitle} subtitle={emptySubtitle} />
          ) : (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelect(item)}
                  className={`card ${selected?.id === item.id ? "cardselected" : ""}`}
                >
                  <h4 className="text-sm text-text-secondary">{renderCardSubtitle(item)}</h4>
                  <h1 className="text-text-primary">{item.name}</h1>
                  {item.description && <RichTextView content={item.description} />}
                  <div className="tag-div">
                    {item.tags && item.tags.map((tag) => <h6 key={`${item.id}-${tag}`}>{tag}</h6>)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div >
          {selected && (
            <div className="border-l border-border fixed right-0 top-0 md:top-auto w-75 h-full bg-bg-card">
              <IconX onClick={() => onSelect(undefined)} size={20} className="fixed right-2 mt-2 cursor-pointer z-1" />
              {renderDetail(selected)}
            </div>
          )}
        </div>
      </div>
    </>
  );

  return (
    <EntityLookupProvider entities={lookupEntities}>
      {wrapInColumn ? <div className="flex flex-col max-h-screen  relative">{content}</div> : content}
    </EntityLookupProvider>
  );
}
