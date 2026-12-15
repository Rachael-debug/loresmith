import { useNavigate, useParams } from "react-router-dom";
import { useTheme } from "../theme/theme";
import { LOCATION_SECTIONS_BY_THEME } from "../components/location-sections";
import type { Location } from "../types/entities";
import { createLocation, updateLocation } from "../db/entities";
import { useWorldEntities } from "../shared/hooks/useWorldEntities";
import { useCurrentWorldId } from "../shared/hooks/useCurrentWorldId";
import { useEntityDraft } from "../shared/hooks/useEntityDraft";
import { EntityLookupProvider } from "../components/editor/EntityLookupContext";
import { EntityEditor } from "../components/EntityEditor";

// Keyed on the route id so that going from /:id to /new (or to another id)
// mounts a fresh editor instead of keeping the previous draft.
export function LocationEditorPage() {
  const { id } = useParams<{ id?: string }>();
  return <LocationEditor key={id ?? "new"} />;
}

const NEW_LOCATION: Partial<Location> = {};

function LocationEditor() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const currentWorldId = useCurrentWorldId();
  const { theme } = useTheme();
  const { draft, handleChange } = useEntityDraft<Location>(id, NEW_LOCATION);
  const [allEntities] = useWorldEntities(currentWorldId);

  async function handleSave() {
    if (!currentWorldId) return;
    if (id) {
      await updateLocation(id, draft);
    } else {
      await createLocation(currentWorldId, { ...draft, locationType: draft.locationType ?? "" });
    }
    navigate(`/world/${currentWorldId}/locations`);
  }

  return (
    <EntityLookupProvider entities={allEntities}>
      <EntityEditor
        entityLabel="Location"
        listPath="locations"
        isEditing={Boolean(id)}
        name={draft.name ?? ""}
        onNameChange={(name) => handleChange("name", name)}
        sections={LOCATION_SECTIONS_BY_THEME[theme.id]}
        sectionProps={{
          draft,
          onChange: handleChange,
          locationId: id ?? null,
          worldId: currentWorldId ?? "",
        }}
        onSave={handleSave}
      />
    </EntityLookupProvider>
  );
}
