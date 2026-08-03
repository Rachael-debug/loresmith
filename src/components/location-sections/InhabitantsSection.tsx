import { useEffect, useState } from "react";
import { useTheme } from "../../theme/theme";
import type { Faction } from "../../types/entities";
import { Field } from "../character-sections/Field";
import type { SectionProps } from "./types";
import { useParams } from "react-router-dom";
import { getEntitiesByType } from "../../db/entities";

export function InhabitantsSection({ draft, onChange }: SectionProps) {
  const updateInhabitants = (
    key: keyof NonNullable<typeof draft.inhabitants>,
    value: string | string[],
  ) => {
    onChange("inhabitants", { ...draft.inhabitants, [key]: value });
  };

  const [factions, setFactions] = useState<Faction[]>([]);
  const [selectedFactionId, setSelectedFactionId] = useState("");
  const { worldId } = useParams<{ worldId: string }>();

  useEffect(() => {
    if (!worldId) return;
    getEntitiesByType<Faction>(worldId, "faction").then(setFactions);
  }, [worldId]);

  const factionsPresent = Array.isArray(draft.inhabitants?.factionsPresent)
    ? draft.inhabitants.factionsPresent
    : [];
  const { theme } = useTheme();

  function addFaction(factionName: string) {
    if (!factionName) return;
    if (factionsPresent.includes(factionName)) return;
    const nextFactions = [...factionsPresent, factionName];
    updateInhabitants("factionsPresent", nextFactions);
  }

  function removeTag(factionName: string) {
    const nextFactions = factionsPresent.filter((f) => f !== factionName);
    updateInhabitants("factionsPresent", nextFactions);
  }

  function handleFactionSelect(event: React.ChangeEvent<HTMLSelectElement>) {
    const selectedFaction = factions.find((faction) => faction.id === event.target.value);
    if (selectedFaction) {
      addFaction(selectedFaction.name);
    }
    setSelectedFactionId("");
  }

  return (
    <div>
      <Field
        label="Primary Inhabitants"
        placeholder="Describe the people or creatures who call this place home…"
        multiline
        onChange={(v) => updateInhabitants("primaryInhabitants", v)}
        value={draft.inhabitants?.primaryInhabitants ?? ""}
      />

      <label className="flex flex-col gap-1 mt-2">
          <span className="text-[10px] uppercase tracking-widest text-text-secondary">
            Factions Present
          </span>
          <div
            className={`rounded-sm border border-border ${theme.id === "literary-historical" ? "bg-bg-surface-alt" : "bg-bg-surface"} px-2 py-2 text-sm text-text-primary`}
          >
            <div className="mb-2 flex flex-wrap gap-2">
              {factionsPresent.map((faction) => (
                <button
                  key={faction}
                  type="button"
                  onClick={() => removeTag(faction)}
                  className="flex items-center gap-1 rounded-full border border-accent-primary/30 bg-accent-primary/10 px-2.5 py-1 text-[11px] text-accent-primary"
                >
                  <span>{faction}</span>
                  <span className="text-[10px]">×</span>
                </button>
              ))}
            </div>

            <select
              className={`w-full rounded-sm border border-border bg-bg-surface px-2 py-1 text-sm text-text-primary ${theme.id === "literary-historical" ? "bg-bg-surface-alt" : "bg-bg-surface"}`}
              value={selectedFactionId}
              onChange={handleFactionSelect}
            >
              <option value="">Select a faction…</option>
              {factions
                .filter((faction) => !factionsPresent.includes(faction.name))
                .map((faction) => (
                  <option key={faction.id} value={faction.id}>
                    {faction.name}
                  </option>
                ))}
            </select>
          </div>
        </label>

      <div className="grid md:grid-cols-2 grid-cols-1 gap-4 mt-4">
        <Field
          label="Key figure here"
          placeholder="e.g. Sael Dravorn..."
          onChange={(v) => updateInhabitants("keyFigureId", v)}
          value={draft.inhabitants?.keyFigureId ?? ""}
        />

        <Field
          label="Notable groups"
          placeholder="e.g. Council nobles, dock workers, underground refugees…"
          onChange={(v) => updateInhabitants("notableGroups", v)}
          value={draft.inhabitants?.notableGroups ?? ""}
        />
      </div>
    </div>
  );
}
