import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../theme/theme";
import { useWorldStore } from "../store/worldStore";
import { deleteEntity } from "../db/entities";
import type { Location } from "../types/entities";
import { useEntitiesOfType, useWorldEntities } from "../shared/hooks/useWorldEntities";
import { useResetOnChange } from "../shared/hooks/useResetOnChange";
import { useCurrentWorldId } from "../shared/hooks/useCurrentWorldId";
import { EntityListLayout } from "../components/EntityListLayout";
import IndividualLocation from "../components/individualLocation";

export function LocationListPage() {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const currentWorldId = useCurrentWorldId();
  const [locations, reloadLocations] = useEntitiesOfType<Location>(currentWorldId, "location");
  const [allEntities, reloadAllEntities] = useWorldEntities(currentWorldId);
  const [selectedLocation, setSelectedLocation] = useState<Location>();
  useResetOnChange(currentWorldId, () => setSelectedLocation(undefined));
  const currentWorld = useWorldStore(
    (s) => s.worlds.find((w) => w.id === currentWorldId) ?? null,
  );

  async function handleDelete(id: string) {
    if (!currentWorldId) return;
    await deleteEntity(id);
    await Promise.all([reloadLocations(), reloadAllEntities()]);
    setSelectedLocation(undefined);
  }

  return (
    <EntityListLayout
      title={theme.vocabulary.entityLabelsPlural.location}
      worldName={currentWorld?.name}
      addLabel={theme.vocabulary.entityLabels.location}
      onAdd={() => navigate("new")}
      items={locations}
      lookupEntities={allEntities}
      emptyTitle={theme.vocabulary.emptyTitle.location}
      emptySubtitle={theme.vocabulary.emptySubtitle.location}
      renderCardSubtitle={(l) => l.locationType}
      selected={selectedLocation}
      onSelect={setSelectedLocation}
      renderDetail={(l) => (
        <IndividualLocation location={l} worldId={currentWorldId} handleDelete={() => handleDelete(l.id)} />
      )}
    />
  );
}
