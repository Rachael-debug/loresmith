import { useState } from "react";
import { useTheme } from "../theme/theme";
import { useWorldStore } from "../store/worldStore";
import { deleteEntity } from "../db/entities";
import { useEntitiesOfType, useWorldEntities } from "../shared/hooks/useWorldEntities";
import { useResetOnChange } from "../shared/hooks/useResetOnChange";
import type { Location } from "../types/entities";
import { EntityLookupProvider } from "../components/editor/EntityLookupContext";
import { RichTextView } from "../components/editor/RichTextView";
import WorldNav from "../components/WorldNav";
import { EmptyBox } from "../components/EmptyBox";
import IndividualLocation from "../components/individualLocation";
import { IconX } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { useCurrentWorldId } from "../shared/hooks/useCurrentWorldId";

export function LocationListPage() {
  const { theme } = useTheme();
  const currentWorldId = useCurrentWorldId();
  const [locations, reloadLocations] = useEntitiesOfType<Location>(currentWorldId, "location");
  const [allEntities, reloadAllEntities] = useWorldEntities(currentWorldId);
  const [selectedLocation, setSelectedLocation] = useState<Location>();
  useResetOnChange(currentWorldId, () => setSelectedLocation(undefined));
  const navigate = useNavigate();


  async function handleDelete(id: string) {
    if (!currentWorldId) return;
    await deleteEntity(id);
    await Promise.all([reloadLocations(), reloadAllEntities()]);
    setSelectedLocation(undefined);
  }

  const currentWorld = useWorldStore(
    (s) => s.worlds.find((w) => w.id === currentWorldId) ?? null,
  );

  return (
    <EntityLookupProvider entities={allEntities}>
      <WorldNav
        title={theme.vocabulary.entityLabelsPlural.location}
        world={currentWorld?.name}
      >
        <button
          onClick={() => navigate('new')}
          className={`rounded-lg text-xs border border-border bg-bg-surface px-3 py-1.5 text-text-primary ${theme.id === "literary-historical" ? "text-white" : ""} `}
        >
          + Add {theme.vocabulary.entityLabels.location.toLowerCase()}
        </button>
      </WorldNav>
        <div
          className={`grid overflow-hidden  relative grid-rows-[auto_1fr]  ${selectedLocation ? "md:grid-cols-[1fr_300px]" : "grid-cols-1"}`}
        >
          <div className="p-4 overflow-y-scroll ">
            {locations.length < 1 ? (
              <EmptyBox
                title={theme.vocabulary.emptyTitle.location}
                subtitle={theme.vocabulary.emptySubtitle.location}
              />
            ) : (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                {locations.map((l) => (
                  <div
                    key={l.id}
                    onClick={() => setSelectedLocation(l)}
                    className={`card ${selectedLocation?.id === l.id ? "cardselected" : ""}`}
                  >
                    <h4 className="text-sm text-text-secondary">
                      {l.locationType}
                    </h4>
                    <h1 className="text-text-primary">{l.name}</h1>
                    {l.description && <RichTextView content={l.description} />}
                    <div className="tag-div">
                      {l.tags && l.tags.map((tag) => <h6>{tag}</h6>)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div >
            {selectedLocation && (
              <div className="border-l border-border fixed right-0 top-0 md:top-auto w-75 h-full bg-bg-card">
                <IconX  onClick={()=>setSelectedLocation(undefined)} size={20} className="fixed right-2 mt-2 cursor-pointer z-1"/>
                <IndividualLocation location={selectedLocation} worldId={currentWorldId} handleDelete={()=>handleDelete(selectedLocation.id)}/>
              </div>
            )}
          </div>
        </div>
    
    </EntityLookupProvider>
  );
}
