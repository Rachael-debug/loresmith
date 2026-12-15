import { useEffect, useState } from "react";
import { EntityLookupProvider } from "../components/editor/EntityLookupContext";
import { getAllEntities, getWorldNotes, updateWorldNote } from "../db/entities";
import type { AnyEntity } from "../types/entities";
import { useWorldStore } from "../store/worldStore";
import type { WorldNote } from "../db/entities";
import { RichTextView } from "../components/editor/RichTextView";
import { useTheme } from "../theme/theme";
import { getInitials } from "../utils/utils";
import { formatDistanceToNow } from "date-fns";
import { EmptyBox } from "../components/EmptyBox";
import { IconSearch, IconX } from "@tabler/icons-react";
import * as Switch from "@radix-ui/react-switch";
import WorldNav, { MobileNavigationTrigger } from "../components/WorldNav";
import IndividualNote from "../components/individualNote";
import AddNote from "../components/AddNoteDialog";


async function loadNotesData(worldId: string) {
  const [entities, notes] = await Promise.all([
    getAllEntities(worldId),
    getWorldNotes(worldId),
  ]);
  return { entities, notes };
}

function formatUpdatedAt(updatedAt: number) {
  return formatDistanceToNow(new Date(updatedAt), { addSuffix: true });
}

export function NotesPage() {
  const [allEntities, setAllEntities] = useState<AnyEntity[]>([]);
  const [entitiesToReview, setEntitiesToReview] = useState<WorldNote[]>([]);
  const currentWorldId = useWorldStore((s) => s.currentWorldId);
  const [activeFilter, setActiveFilter] = useState<AnyEntity["type"] | "all">(
    "all",
  );
  const { theme } = useTheme();
  const [searchInput, setSearchInput] = useState("");
  const [viewSecrets, setViewSecrets] = useState(false);
  const [selectedNote, setSelectedNote] = useState<WorldNote>();
  const [showAddConfirm, setShowAddConfirm] = useState(false);

  async function refresh(worldId: string) {
    const { entities, notes } = await loadNotesData(worldId);
    setAllEntities(entities);
    setSelectedNote(undefined);
    setEntitiesToReview(notes);
  }

  useEffect(() => {
    if (!currentWorldId) return;
    let cancelled = false;
    loadNotesData(currentWorldId).then(({ entities, notes }) => {
      if (cancelled) return;
      setAllEntities(entities);
      setSelectedNote(undefined);
      setEntitiesToReview(notes);
    });
    return () => {
      cancelled = true;
    };
  }, [currentWorldId]);

  console.log(entitiesToReview);

  //   useEffect(()=>{
  //     if(activeFilter === "all"){
  //         setFilteredNotes(entitiesToReview)
  //     } else{
  //         setFilteredNotes(entitiesToReview.filter((type) => type.entityType === activeFilter))
  //     }

  //   }, [activeFilter])

  async function handleEdit(note: WorldNote, newContent: string) {
    if (!currentWorldId) return;

    await updateWorldNote(note, newContent);
    await refresh(currentWorldId);
    const updatedNote = {
    ...note,
    content: newContent,
    updatedAt: Date.now(),
  };

   setSelectedNote(updatedNote);
  }

  async function handleDelete(note: WorldNote) {
    if (!currentWorldId) return;
    await updateWorldNote(note, "");
    await refresh(currentWorldId);
  }

  const filteredNotes = entitiesToReview.filter((note) => {
    if (!viewSecrets && note.kind === "secret") {
      return false;
    }
    const matchesFilter =
      activeFilter === "all" || note.entityType === activeFilter;
    const cleanSearch = searchInput.trim().toLowerCase();
    const matchesSearch =
      cleanSearch === "" || note.entityName.toLowerCase().includes(cleanSearch);

    if (cleanSearch !== "") {
      return matchesSearch;
    }
    return matchesFilter;
  });

  // const filter = {
  //     label: theme.vocabulary.entityLabelsPlural[activeFilter as keyof typeof theme.vocabulary.entityLabelsPlural] || "All",
  //     value: activeFilter,

  // }
  type FilterOption = {
    label: string;
    value: AnyEntity["type"] | "all";
  };

  const filter: FilterOption[] = [
    { label: "All", value: "all" },
    {
      label: theme.vocabulary.entityLabelsPlural.character,
      value: "character",
    },
    {
      label: theme.vocabulary.entityLabelsPlural.location,
      value: "location",
    },
    {
      label: theme.vocabulary.entityLabelsPlural.concept,
      value: "concept",
    },
    {
      label: theme.vocabulary.entityLabelsPlural.event,
      value: "event",
    },
    {
      label: theme.vocabulary.entityLabelsPlural.faction,
      value: "faction",
    },
    // {
    //   label: theme.vocabulary.entityLabelsPlural.item,
    //   value: "item",
    // },
  ];

  const currentWorld = useWorldStore(
    (s) => s.worlds.find((w) => w.id === currentWorldId) ?? null,
  );
  return (
    <EntityLookupProvider entities={allEntities}>
      <WorldNav
        title={theme.vocabulary.notesLabel}
        world={currentWorld?.name}
      >
        <button
          onClick={() => setShowAddConfirm(true)}
          className={`rounded-lg text-xs border border-border bg-bg-surface px-3 py-1.5 text-text-primary ${theme.id === "literary-historical" ? "text-white" : ""} `}
        >
          + Create Note
        </button>
      </WorldNav>
      <main className="p-4">
        <div className="flex justify-between items-center mb-7 flex-wrap gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <MobileNavigationTrigger />
            {filter.map((f) => (
              <div
                onClick={() => setActiveFilter(f.value)}
                className={`text-xs  border cursor-pointer font-light rounded-md px-3 py-1 ${activeFilter === f.value ? "bg-accent-primary/10 text-accent-primary border-accent-primary" : "text-text-secondary border-border bg-bg-card"}`}
              >
                {f.label}
              </div>
            ))}
          </div>
          <div className="flex gap-3 items-center">
            <label className="switch text-xs text-text-secondary flex gap-1 items-center">
              Show secrets
            </label>
            <Switch.Root
              id="secret"
              checked={viewSecrets}
              onCheckedChange={setViewSecrets}
              className="relative flex h-5 w-10 shrink-0 cursor-pointer items-center rounded-lg bg-gray-300 transition-all duration-200 data-[state=checked]:bg-accent-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tertiary/30"
            >
              <Switch.Thumb
                className="pointer-events-none h-4 w-4 -translate-x-2.5 rounded-lg bg-white shadow-[0_1px_3px_rgba(0,0,0,0.2)] transition-transform duration-200 data-[state=checked]:translate-x-2.5"
              />
            </Switch.Root>
            <label className="flex border gap-2 border-border items-center w-fit focus:border-accent-primary py-1 px-2 rounded-md bg-bg-card">
              <IconSearch className="mx-1 size-4 text-accent-primary" />
              <input
                onChange={(e) => setSearchInput(e.target.value)}
                type="search"
                className="h-6 min-w-60 focus:border-0 focus:outline-0 text-sm"
                placeholder={`Search ${theme.vocabulary.notesLabel}...`}
              />
            </label>


          </div>
        </div>
        {filteredNotes.length < 1 ? (
          <EmptyBox
            title={`No ${theme.vocabulary.notesLabel} found`}
            subtitle="Notes and secrets added to entities show here"
          />
        ) : (
          <div className={`grid overflow-hidden  relative grid-rows-[auto_1fr]  ${selectedNote ? "md:grid-cols-[1fr_300px]" : "grid-cols-1"}`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredNotes.map((note) => (
                <div
                  key={note.id}
                  onClick={() => setSelectedNote(note)}
                  className={`flex gap-3 bg-bg-card p-5 border border-border rounded-md cursor-pointer hover:border-accent-primary  ${selectedNote?.id === note.id ? "cardselected bg-accent-primary" : ""}`}
                >
                  <span
                    className={`font-display border h-fit ${note.entityType === "character" ? "border-accent-secondary bg-accent-secondary/5 text-accent-secondary" : "border-accent-tertiary bg-accent-tertiary/5 text-accent-tertiary"}  p-2 rounded-sm   mr-2`}
                  >
                    {getInitials({ name: note.entityName })}
                  </span>
                  <div className="flex flex-col flex-1 gap-1 justify-between">
                    <div className="flex flex-col gap-1">
                      <div className="flex gap-4 items-center justify-between">
                        <h4 className="font-display">{note.entityName}</h4>
                        <div className="flex gap-4 items-center justify-between">
                          <p className="uppercase text-[10px] tracking-widest text-text-secondary">
                            {note.entityType}
                          </p>
                          <p className="capitalize rounded-md text-xs px-2 py-1 bg-accent-primary/20 text-accent-primary">
                            {note.kind}
                          </p>
                        </div>
                      </div>
                      <div className="italic">
                        <RichTextView content={note.content} />
                      </div>
                    </div>
                    <p className="text-[10px] text-text-secondary italic mt-2 place-items-baseline">
                      {formatUpdatedAt(note.updatedAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div >
              {selectedNote && (
                <div className="border-l border-border fixed right-0 top-0 md:top-auto w-75 h-full bg-bg-card">
                  <IconX onClick={() => setSelectedNote(undefined)} size={20} className="fixed right-2 mt-2 cursor-pointer z-1" />
                  <IndividualNote
                    note={selectedNote}
                    date={formatUpdatedAt(selectedNote.updatedAt)}
                    handleEdit={(nextContent) => handleEdit(selectedNote, nextContent)}
                    handleDelete={() => handleDelete(selectedNote)}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </main>
      {
        showAddConfirm && (
          <AddNote
            onClose={() => setShowAddConfirm(false)}
            onCreated={() => {
              if (currentWorldId) refresh(currentWorldId);
            }}
          />
        )
      }
    </EntityLookupProvider>
  );
}
