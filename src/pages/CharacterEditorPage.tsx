import { useNavigate, useParams } from "react-router-dom";
import { CHARACTER_SECTIONS } from "../components/character-sections";
import type { Character } from "../types/entities";
import { createCharacter, updateCharacter } from "../db/entities";
import { useCurrentWorldId } from "../shared/hooks/useCurrentWorldId";
import { useEntityDraft } from "../shared/hooks/useEntityDraft";
import { EntityEditor } from "../components/EntityEditor";

// Keyed on the route id so that going from /:id to /new (or to another id)
// mounts a fresh editor instead of keeping the previous draft.
export function CharacterEditorPage() {
  const { id } = useParams<{ id?: string }>();
  return <CharacterEditor key={id ?? "new"} />;
}

const NEW_CHARACTER: Partial<Character> = { status: "alive" };

function CharacterEditor() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const currentWorldId = useCurrentWorldId();
  const { draft, handleChange } = useEntityDraft<Character>(id, NEW_CHARACTER);

  async function handleSave() {
    if (!currentWorldId) return;
    if (id) {
      await updateCharacter(id, draft);
    } else {
      await createCharacter(currentWorldId, draft);
    }
    navigate(`/world/${currentWorldId}/characters`);
  }

  return (
    <EntityEditor
      entityLabel="Character"
      listPath="characters"
      isEditing={Boolean(id)}
      name={draft.name ?? ""}
      onNameChange={(name) => handleChange("name", name)}
      sections={CHARACTER_SECTIONS}
      sectionProps={{
        draft,
        onChange: handleChange,
        characterId: id ?? null,
        worldId: currentWorldId ?? "",
      }}
      onSave={handleSave}
    />
  );
}
