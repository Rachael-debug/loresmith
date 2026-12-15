import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../theme/theme";
import { useWorldStore } from "../store/worldStore";
import { deleteEntity } from "../db/entities";
import type { Character } from "../types/entities";
import { useEntitiesOfType, useWorldEntities } from "../shared/hooks/useWorldEntities";
import { useResetOnChange } from "../shared/hooks/useResetOnChange";
import { useCurrentWorldId } from "../shared/hooks/useCurrentWorldId";
import { EntityListLayout } from "../components/EntityListLayout";
import IndividualCharacter from "../components/individualCharacter";

export function CharacterListPage() {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const currentWorldId = useCurrentWorldId();
  const [characters, reloadCharacters] = useEntitiesOfType<Character>(currentWorldId, "character");
  const [allEntities, reloadAllEntities] = useWorldEntities(currentWorldId);
  const [selectedCharacter, setSelectedCharacter] = useState<Character>();
  useResetOnChange(currentWorldId, () => setSelectedCharacter(undefined));
  const currentWorld = useWorldStore(
    (s) => s.worlds.find((w) => w.id === currentWorldId) ?? null,
  );

  async function handleDelete(id: string) {
    if (!currentWorldId) return;
    await deleteEntity(id);
    await Promise.all([reloadCharacters(), reloadAllEntities()]);
    setSelectedCharacter(undefined);
  }

  return (
    <EntityListLayout
      wrapInColumn
      title={theme.vocabulary.entityLabelsPlural.character}
      worldName={currentWorld?.name}
      addLabel={theme.vocabulary.entityLabels.character}
      onAdd={() => navigate("new")}
      items={characters}
      lookupEntities={allEntities}
      emptyTitle={theme.vocabulary.emptyTitle.character}
      emptySubtitle={theme.vocabulary.emptySubtitle.character}
      renderCardSubtitle={(c) => <>{c.role} . {c.status}</>}
      selected={selectedCharacter}
      onSelect={setSelectedCharacter}
      renderDetail={(c) => (
        <IndividualCharacter character={c} worldId={currentWorldId} handleDelete={() => handleDelete(c.id)} />
      )}
    />
  );
}
